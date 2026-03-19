"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ProgressCard from "@/components/ui/progress-card";
import SectionCard from "@/components/ui/section-card";
import ImageUploadField from "@/components/ui/image-upload-field";
import {
  createEmptyFormState,
  formSections,
  getCompletion,
  getSectionCompletion,
  isFieldVisible,
  readMultiValue,
  writeMultiValue,
  type FieldOption,
  type FormField,
  type FormState,
  type UploadItem,
  type UploadState,
} from "@/lib/form-schema";

const STORAGE_KEY = "client_portal_text_backup_v4";

export default function DashboardClient() {
  const router = useRouter();

  const [formData, setFormData] = useState<FormState>(createEmptyFormState());
  const [uploads, setUploads] = useState<UploadState>({});
  const [lastSavedText, setLastSavedText] = useState("Not saved yet");
  const [statusText, setStatusText] = useState("Loading...");
  const [isBooting, setIsBooting] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState("");
  const [openSelectName, setOpenSelectName] = useState<string | null>(null);

  const completion = useMemo(() => getCompletion(formData, uploads), [formData, uploads]);

  useEffect(() => {
    async function boot() {
      try {
        const res = await fetch("/api/form", {
          method: "GET",
          cache: "no-store",
        });

        if (res.ok) {
          const data = await res.json();

          setFormData({
            ...createEmptyFormState(),
            ...(data.formData || {}),
          });

          setUploads((data.uploads || {}) as UploadState);

          if (data.updatedAt) {
            setLastSavedText(
              `Saved to Google Sheets on ${new Date(data.updatedAt).toLocaleString()}`
            );
            setStatusText("Loaded saved data from Google Sheets.");
          } else {
            setStatusText("No saved form data found yet.");
          }
        } else {
          const raw = window.localStorage.getItem(STORAGE_KEY);

          if (raw) {
            const parsed = JSON.parse(raw) as FormState;
            setFormData({
              ...createEmptyFormState(),
              ...parsed,
            });
            setStatusText("Loaded local text backup.");
          } else {
            setStatusText("Start filling the form.");
          }
        }
      } catch {
        const raw = window.localStorage.getItem(STORAGE_KEY);

        if (raw) {
          const parsed = JSON.parse(raw) as FormState;
          setFormData({
            ...createEmptyFormState(),
            ...parsed,
          });
          setStatusText("Loaded local text backup.");
        } else {
          setStatusText("Start filling the form.");
        }
      } finally {
        setIsBooting(false);
      }
    }

    boot();
  }, []);

  useEffect(() => {
    if (isBooting) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  }, [formData, isBooting]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-select-root='true']")) {
        setOpenSelectName(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    if (
      formData.whatsappSameAsPhone === "yes" &&
      formData.primaryPhone &&
      formData.whatsappNumber !== formData.primaryPhone
    ) {
      setFormData((prev) => ({
        ...prev,
        whatsappNumber: prev.primaryPhone,
      }));
    }
  }, [formData.whatsappSameAsPhone, formData.primaryPhone, formData.whatsappNumber]);

  function updateValue(name: string, value: string) {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setStatusText("Changes updated in the browser. Click Save draft when you are ready.");
  }

  function clearValue(name: string) {
    setFormData((prev) => ({
      ...prev,
      [name]: "",
    }));
    setStatusText("Selection cleared.");
  }

  function toggleCheckboxValue(name: string, value: string) {
    const current = readMultiValue(formData[name] || "");
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];

    setFormData((prev) => ({
      ...prev,
      [name]: writeMultiValue(next),
    }));

    setStatusText("Selection updated. Click Save draft when you are ready.");
  }

  async function handleFileSelect(fieldName: string, newFiles: File[], multiple?: boolean) {
    if (!newFiles.length) return;

    setUploadingField(fieldName);
    setStatusText("Uploading image(s) to Google Drive...");

    try {
      const uploadedItems: UploadItem[] = [];

      for (const file of newFiles) {
        const body = new FormData();
        body.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body,
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data?.message || "Upload failed.");
        }

        uploadedItems.push(data.item as UploadItem);
      }

      setUploads((prev) => {
        const existing = prev[fieldName] || [];
        return {
          ...prev,
          [fieldName]: multiple ? [...existing, ...uploadedItems] : uploadedItems.slice(0, 1),
        };
      });

      setStatusText("Upload complete. Click Save draft to store the file links in Google Sheets.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Upload failed.";
      setStatusText(message);
      alert(message);
    } finally {
      setUploadingField("");
    }
  }

  function handleFileRemove(fieldName: string, index: number) {
    setUploads((prev) => {
      const current = [...(prev[fieldName] || [])];
      current.splice(index, 1);

      return {
        ...prev,
        [fieldName]: current,
      };
    });

    setStatusText("Removed from the form. This does not delete the file from Google Drive.");
  }

  async function handleSaveDraftNow() {
    setIsSaving(true);
    setStatusText("Saving to Google Sheets...");

    try {
      const res = await fetch("/api/form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formData,
          uploads,
          completion: completion.percent,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || "Save failed.");
      }

      setLastSavedText(
        `Saved to Google Sheets on ${new Date(data.updatedAt).toLocaleString()}`
      );
      setStatusText("Saved successfully to Google Sheets.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Save failed.";
      setStatusText(message);
      alert(message);
    } finally {
      setIsSaving(false);
    }
  }

  function handleResetDraft() {
    const ok = window.confirm(
      "This clears the form on screen. If you want the blank version saved to Google Sheets too, click Save draft after reset."
    );

    if (!ok) return;

    setFormData(createEmptyFormState());
    setUploads({});
    window.localStorage.removeItem(STORAGE_KEY);
    setLastSavedText("Cleared locally");
    setStatusText("Form reset. Click Save draft if you want to overwrite Google Sheets too.");
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  function optionCardClass(selected: boolean) {
    return selected
      ? "border-blue-500/40 bg-blue-500/15 text-white"
      : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/20";
  }

  function renderSelect(field: FormField) {
    const options = field.options || [];
    const selected = options.find((option) => option.value === (formData[field.name] || ""));
    const isOpen = openSelectName === field.name;

    return (
      <div className="rounded-3xl border border-white/10 bg-black/20 p-4 min-w-0">
        <label className="mb-2 block text-sm font-medium text-zinc-100">
          {field.label}
        </label>

        <div data-select-root="true" className="relative">
          <button
            type="button"
            onClick={() => setOpenSelectName(isOpen ? null : field.name)}
            className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-sm text-white"
          >
            <span className={selected ? "text-white" : "text-zinc-500"}>
              {selected?.label || field.placeholder || "Select an option"}
            </span>
            <span className="ml-3 text-zinc-400">{isOpen ? "▴" : "▾"}</span>
          </button>

          {isOpen ? (
            <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 max-h-72 overflow-auto rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl">
              <button
                type="button"
                onClick={() => {
                  clearValue(field.name);
                  setOpenSelectName(null);
                }}
                className="w-full border-b border-white/10 px-4 py-3 text-left text-sm text-zinc-400 hover:bg-white/[0.04]"
              >
                Clear selection
              </button>

              {options.map((option) => {
                const optionSelected = option.value === formData[field.name];

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      updateValue(field.name, option.value);
                      setOpenSelectName(null);
                    }}
                    className={`w-full px-4 py-3 text-left text-sm transition ${
                      optionSelected
                        ? "bg-blue-500/15 text-white"
                        : "text-zinc-300 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span>{option.label}</span>
                      {optionSelected ? (
                        <span className="text-blue-300">✓</span>
                      ) : null}
                    </div>
                    {option.description ? (
                      <p className="mt-1 text-xs text-zinc-500">{option.description}</p>
                    ) : null}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {field.helperText ? (
          <p className="mt-2 text-xs leading-5 text-zinc-500">{field.helperText}</p>
        ) : null}
      </div>
    );
  }

  function renderRadio(field: FormField) {
    return (
      <div className="rounded-3xl border border-white/10 bg-black/20 p-4 min-w-0">
        <label className="mb-3 block text-sm font-medium text-zinc-100">
          {field.label}
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          {(field.options || []).map((option) => {
            const selected = (formData[field.name] || "") === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => updateValue(field.name, option.value)}
                className={`rounded-2xl border px-4 py-3 text-left transition ${optionCardClass(
                  selected
                )}`}
              >
                <p className="text-sm font-medium">{option.label}</p>
                {option.description ? (
                  <p className="mt-1 text-xs text-zinc-400">{option.description}</p>
                ) : null}
              </button>
            );
          })}
        </div>

        {field.helperText ? (
          <p className="mt-2 text-xs leading-5 text-zinc-500">{field.helperText}</p>
        ) : null}
      </div>
    );
  }

  function renderCheckboxGroup(field: FormField) {
    const selectedValues = readMultiValue(formData[field.name] || "");

    return (
      <div className="rounded-3xl border border-white/10 bg-black/20 p-4 min-w-0">
        <div className="mb-3 flex items-center justify-between gap-3">
          <label className="block text-sm font-medium text-zinc-100">
            {field.label}
          </label>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-400">
            {selectedValues.length} selected
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {(field.options || []).map((option) => {
            const selected = selectedValues.includes(option.value);

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => toggleCheckboxValue(field.name, option.value)}
                className={`min-w-0 rounded-2xl border px-4 py-3 text-left transition ${optionCardClass(
                  selected
                )}`}
              >
                <p className="break-words text-sm font-medium">{option.label}</p>
                {option.description ? (
                  <p className="mt-1 text-xs text-zinc-400">{option.description}</p>
                ) : null}
              </button>
            );
          })}
        </div>

        {field.helperText ? (
          <p className="mt-2 text-xs leading-5 text-zinc-500">{field.helperText}</p>
        ) : null}
      </div>
    );
  }

  function renderTextInput(field: FormField) {
    return (
      <div className="rounded-3xl border border-white/10 bg-black/20 p-4 min-w-0">
        <label className="mb-2 block text-sm font-medium text-zinc-100">
          {field.label}
        </label>
        <input
          type={field.type}
          value={formData[field.name] || ""}
          onChange={(e) => updateValue(field.name, e.target.value)}
          placeholder={field.placeholder}
          className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-500"
        />
        {field.helperText ? (
          <p className="mt-2 text-xs leading-5 text-zinc-500">{field.helperText}</p>
        ) : null}
      </div>
    );
  }

  function renderTextarea(field: FormField) {
    return (
      <div className="rounded-3xl border border-white/10 bg-black/20 p-4 min-w-0">
        <label className="mb-2 block text-sm font-medium text-zinc-100">
          {field.label}
        </label>
        <textarea
          rows={5}
          value={formData[field.name] || ""}
          onChange={(e) => updateValue(field.name, e.target.value)}
          placeholder={field.placeholder}
          className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-500"
        />
        {field.helperText ? (
          <p className="mt-2 text-xs leading-5 text-zinc-500">{field.helperText}</p>
        ) : null}
      </div>
    );
  }

  function renderField(field: FormField) {
    if (field.type === "image") {
      return (
        <ImageUploadField
          label={field.label}
          helperText={
            uploadingField === field.name
              ? "Uploading to Google Drive..."
              : field.helperText
          }
          multiple={field.multiple}
          files={uploads[field.name] || []}
          onFilesSelected={(files) =>
            handleFileSelect(field.name, files, field.multiple)
          }
          onRemove={(index) => handleFileRemove(field.name, index)}
        />
      );
    }

    if (field.type === "textarea") {
      return renderTextarea(field);
    }

    if (field.type === "select") {
      return renderSelect(field);
    }

    if (field.type === "radio") {
      return renderRadio(field);
    }

    if (field.type === "checkbox-group") {
      return renderCheckboxGroup(field);
    }

    return renderTextInput(field);
  }

  if (isBooting) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-16">
        <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl">
          <h1 className="text-2xl font-semibold text-white">Loading portal...</h1>
          <p className="mt-3 text-sm text-zinc-400">
            Fetching saved data from Google Sheets.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6 min-w-0">
          <div className="overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-blue-500/15 via-white/[0.04] to-emerald-500/10 p-6 shadow-2xl">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="min-w-0">
                <p className="text-sm uppercase tracking-[0.2em] text-blue-300">
                  Client Dashboard
                </p>
                <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                  Fill your website and photo details
                </h1>
                <p className="mt-3 max-w-3xl text-sm text-zinc-300 sm:text-base">
                  Nothing is mandatory in this form. Choose options where possible.
                  Add text only where needed. You can come back later and update it again.
                </p>
              </div>

              <div className="flex flex-wrap gap-1">
                <a
                  href="/google-connect"
                  className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-100"
                >
                  Google connect
                </a>
                <button
                  type="button"
                  onClick={handleSaveDraftNow}
                  disabled={isSaving}
                  className="rounded-2xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-sm font-medium text-blue-100 disabled:opacity-60"
                >
                  {isSaving ? "Saving..." : "Save draft"}
                </button>
                <button
                  type="button"
                  onClick={handleResetDraft}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-200"
                >
                  Logout
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Status</p>
                <p className="mt-2 text-sm font-medium text-white">{statusText}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Last saved</p>
                <p className="mt-2 text-sm font-medium text-white">{lastSavedText}</p>
              </div>
              {/* <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Quick note</p>
                <p className="mt-2 text-sm font-medium text-white">
                  Images upload to Google Drive when selected. Text is saved to Google Sheets when you click Save draft.
                </p>
              </div> */}
            </div>
          </div>

          {formSections.map((section) => {
            const visibleFields = section.fields.filter((field) => isFieldVisible(field, formData));
            const sectionProgress = getSectionCompletion(section, formData, uploads);

            return (
              <SectionCard
                key={section.id}
                title={section.title}
                description={section.description}
                badge={`${sectionProgress.answered}/${sectionProgress.total} filled`}
              >
                <div className="mb-5 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400"
                    style={{ width: `${sectionProgress.percent}%` }}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {visibleFields.map((field) => (
                    <div
                      key={field.name}
                      className={
                        field.type === "image" ||
                        field.type === "textarea" ||
                        field.type === "checkbox-group"
                          ? "min-w-0 md:col-span-2"
                          : "min-w-0"
                      }
                    >
                      {renderField(field)}
                    </div>
                  ))}
                </div>
              </SectionCard>
            );
          })}
        </div>

        <aside className="space-y-6 xl:sticky xl:top-6 xl:h-fit">
          <ProgressCard
            percent={completion.percent}
            left={completion.left}
            answered={completion.answered}
            total={completion.total}
          />

          <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 shadow-xl backdrop-blur">
            <h3 className="text-lg font-semibold text-white">How to take photos</h3>
            <div className="mt-4 space-y-3 text-sm text-zinc-400">
              <p>Clean the gym before taking photos.</p>
              <p>Turn on all lights and use natural light if possible.</p>
              <p>Do not use heavy filters.</p>
              <p>Keep the camera straight and send clear photos only.</p>
              <p>Take wide photos for the website and portrait photos for trainers.</p>
              <p>Take some square and vertical photos for social media use.</p>
              <p>Upload member or transformation photos only if you have permission.</p>
            </div>
          </div>

          <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 shadow-xl backdrop-blur">
            <h3 className="text-lg font-semibold text-white">Photo examples</h3>
            <div className="mt-4 space-y-3 text-sm text-zinc-400">
              <p>Main homepage photo: one strong wide photo of the gym.</p>
              <p>Trainer photo: one clear photo facing camera and one coaching photo.</p>
              <p>Gallery photo: machines, weights, cardio, and open workout space.</p>
              <p>Social photo: square or vertical photo with good light.</p>
              <p>Entrance photo: one clean front photo of the gym.</p>
            </div>
          </div>

          <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 shadow-xl backdrop-blur">
            <h3 className="text-lg font-semibold text-white">Best order to fill</h3>
            <div className="mt-4 space-y-3 text-sm text-zinc-400">
              <p>Start with brand basics, contact details, and homepage details.</p>
              <p>Then fill pricing, trainers, timings, and reviews.</p>
              <p>Upload photos after that.</p>
              <p>Click Save draft whenever you stop.</p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}