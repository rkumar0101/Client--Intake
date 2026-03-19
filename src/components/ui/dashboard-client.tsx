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
  type FormField,
  type FormState,
  type UploadItem,
  type UploadState,
} from "@/lib/form-schema";

const STORAGE_KEY = "client_portal_text_backup_v1";

export default function DashboardClient() {
  const router = useRouter();

  const [formData, setFormData] = useState<FormState>(createEmptyFormState());
  const [uploads, setUploads] = useState<UploadState>({});
  const [lastSavedText, setLastSavedText] = useState("Not saved yet");
  const [statusText, setStatusText] = useState("Loading...");
  const [isBooting, setIsBooting] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState("");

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
            setLastSavedText(`Saved to Google Sheets on ${new Date(data.updatedAt).toLocaleString()}`);
            setStatusText("Loaded from Google Sheets.");
          } else {
            setStatusText("No saved Google Sheets data found yet.");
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

  function updateValue(name: string, value: string) {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setStatusText("Text updated. Click Save draft to push changes to Google Sheets.");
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

      setStatusText("Upload complete. Click Save draft to store file links in Google Sheets.");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Upload failed.";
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
      const message =
        error instanceof Error ? error.message : "Save failed.";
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
          required={field.required}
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
      return (
        <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
          <label className="mb-2 block text-sm font-medium text-zinc-100">
            {field.label} {field.required ? <span className="text-red-300">*</span> : null}
          </label>
          <textarea
            rows={5}
            value={formData[field.name] || ""}
            onChange={(e) => updateValue(field.name, e.target.value)}
            placeholder={field.placeholder}
            className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-500"
          />
          {field.helperText ? (
            <p className="mt-2 text-xs text-zinc-500">{field.helperText}</p>
          ) : null}
        </div>
      );
    }

    return (
      <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
        <label className="mb-2 block text-sm font-medium text-zinc-100">
          {field.label} {field.required ? <span className="text-red-300">*</span> : null}
        </label>
        <input
          type={field.type}
          value={formData[field.name] || ""}
          onChange={(e) => updateValue(field.name, e.target.value)}
          placeholder={field.placeholder}
          className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-500"
        />
        {field.helperText ? (
          <p className="mt-2 text-xs text-zinc-500">{field.helperText}</p>
        ) : null}
      </div>
    );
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
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <div className="overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-blue-500/15 via-white/[0.04] to-emerald-500/10 p-6 shadow-2xl">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-blue-300">
                  Client Dashboard
                </p>
                <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                  Fill the full website content and image details
                </h1>
                <p className="mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
                  Required fields increase the completion score first. Images upload directly to your Google Drive.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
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

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Status</p>
                <p className="mt-2 text-sm font-medium text-white">{statusText}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Last saved</p>
                <p className="mt-2 text-sm font-medium text-white">{lastSavedText}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Upload note</p>
                <p className="mt-2 text-sm font-medium text-white">
                  Removing an image from this form does not delete it from Drive.
                </p>
              </div>
            </div>
          </div>

          {formSections.map((section) => {
            const sectionProgress = getSectionCompletion(section, formData, uploads);

            return (
              <SectionCard
                key={section.id}
                title={section.title}
                description={section.description}
                badge={`${sectionProgress.answered}/${sectionProgress.total} done`}
              >
                <div className="mb-5 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400"
                    style={{ width: `${sectionProgress.percent}%` }}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {section.fields.map((field) => (
                    <div
                      key={field.name}
                      className={
                        field.type === "image" || field.type === "textarea"
                          ? "md:col-span-2"
                          : ""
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
            answeredRequired={completion.answeredRequired}
            totalRequired={completion.totalRequired}
          />

          <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 shadow-xl backdrop-blur">
            <h3 className="text-lg font-semibold text-white">Save flow</h3>
            <div className="mt-4 space-y-3 text-sm text-zinc-400">
              <p>Text changes stay in the browser as backup while you type.</p>
              <p>Images upload directly to Google Drive when selected.</p>
              <p>Click Save draft to push text and image links to Google Sheets.</p>
            </div>
          </div>

          <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 shadow-xl backdrop-blur">
            <h3 className="text-lg font-semibold text-white">Image tips</h3>
            <div className="mt-4 space-y-3 text-sm text-zinc-400">
              <p>Use wide photos for hero and gallery.</p>
              <p>Use portrait or action shots for trainer images.</p>
              <p>Keep logo PNG clear and high quality.</p>
              <p>Avoid dark and blurry uploads.</p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}