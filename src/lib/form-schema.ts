export type FieldType =
  | "text"
  | "textarea"
  | "email"
  | "tel"
  | "url"
  | "number"
  | "image";

export type FormState = Record<string, string>;

export type UploadItem = {
  name: string;
  size: number;
  type: string;
  previewUrl: string;
  fileId?: string;
  driveUrl?: string;
};

export type UploadState = Record<string, UploadItem[]>;

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  helperText?: string;
  multiple?: boolean;
}

export interface FormSection {
  id: string;
  title: string;
  description: string;
  fields: FormField[];
}

export const formSections: FormSection[] = [
  {
    id: "business",
    title: "Business basics",
    description: "Main identity and overview details for the gym.",
    fields: [
      {
        name: "gymName",
        label: "Gym name",
        type: "text",
        required: true,
        placeholder: "Fitness Hub",
      },
      {
        name: "legalBusinessName",
        label: "Legal or registered business name",
        type: "text",
        placeholder: "Fitness Hub Private Limited",
      },
      {
        name: "tagline",
        label: "Tagline",
        type: "text",
        required: true,
        placeholder: "Train stronger. Live better.",
      },
      {
        name: "shortIntro",
        label: "Short intro",
        type: "textarea",
        required: true,
        placeholder: "A short 2 to 3 line intro for the website.",
      },
      {
        name: "fullAbout",
        label: "Full about text",
        type: "textarea",
        required: true,
        placeholder: "Tell us the full story, mission, and what makes the gym different.",
      },
      {
        name: "establishedYear",
        label: "Established year",
        type: "number",
        placeholder: "2021",
      },
      {
        name: "targetAudience",
        label: "Target audience",
        type: "text",
        required: true,
        placeholder: "Beginners, working professionals, women, athletes",
      },
      {
        name: "city",
        label: "City",
        type: "text",
        required: true,
        placeholder: "Pune",
      },
      {
        name: "localArea",
        label: "Local area",
        type: "text",
        required: true,
        placeholder: "Kharadi",
      },
    ],
  },
  {
    id: "contact",
    title: "Contact and operations",
    description: "How visitors can reach the gym and when it is open.",
    fields: [
      {
        name: "ownerName",
        label: "Owner or main contact person",
        type: "text",
        required: true,
        placeholder: "Rohan Sharma",
      },
      {
        name: "primaryPhone",
        label: "Primary phone number",
        type: "tel",
        required: true,
        placeholder: "9876543210",
      },
      {
        name: "whatsappNumber",
        label: "WhatsApp number",
        type: "tel",
        required: true,
        placeholder: "9876543210",
      },
      {
        name: "businessEmail",
        label: "Business email",
        type: "email",
        required: true,
        placeholder: "hello@fitnesshub.com",
      },
      {
        name: "fullAddress",
        label: "Full address",
        type: "textarea",
        required: true,
        placeholder: "Complete gym address here",
      },
      {
        name: "mapUrl",
        label: "Google Maps link",
        type: "url",
        required: true,
        placeholder: "https://maps.google.com/...",
      },
      {
        name: "weekdayHours",
        label: "Weekday opening hours",
        type: "text",
        required: true,
        placeholder: "6 AM to 10 PM",
      },
      {
        name: "weekendHours",
        label: "Weekend opening hours",
        type: "text",
        required: true,
        placeholder: "7 AM to 8 PM",
      },
      {
        name: "parkingInfo",
        label: "Parking details",
        type: "text",
        placeholder: "Bike parking available, car parking limited",
      },
    ],
  },
  {
    id: "hero",
    title: "Hero section and CTA",
    description: "Main headline, subheadline, and action buttons.",
    fields: [
      {
        name: "heroHeadline",
        label: "Hero headline",
        type: "text",
        required: true,
        placeholder: "Build strength with expert coaching",
      },
      {
        name: "heroSubheadline",
        label: "Hero subheadline",
        type: "textarea",
        required: true,
        placeholder: "Write a clear, strong website intro under the main headline.",
      },
      {
        name: "primaryCtaText",
        label: "Primary CTA text",
        type: "text",
        required: true,
        placeholder: "Start Free Trial",
      },
      {
        name: "secondaryCtaText",
        label: "Secondary CTA text",
        type: "text",
        placeholder: "View Plans",
      },
      {
        name: "trialOffer",
        label: "Trial offer text",
        type: "text",
        required: true,
        placeholder: "3-day free trial available",
      },
      {
        name: "badgeText",
        label: "Small badge text",
        type: "text",
        placeholder: "Certified trainers | Beginner friendly",
      },
      {
        name: "heroTrustLine",
        label: "Trust line",
        type: "text",
        placeholder: "Trusted by 500+ members",
      },
    ],
  },
  {
    id: "programs",
    title: "Programs and services",
    description: "Training types, support, and gym services.",
    fields: [
      {
        name: "mainPrograms",
        label: "Main programs offered",
        type: "textarea",
        required: true,
        placeholder: "Weight loss, muscle gain, personal training, strength training",
      },
      {
        name: "personalTrainingDetails",
        label: "Personal training details",
        type: "textarea",
        required: true,
        placeholder: "How personal training works at the gym",
      },
      {
        name: "groupClasses",
        label: "Group classes",
        type: "textarea",
        placeholder: "Zumba, HIIT, yoga, functional training",
      },
      {
        name: "ladiesBatch",
        label: "Ladies batch details",
        type: "text",
        placeholder: "Morning ladies batch available",
      },
      {
        name: "beginnerSupport",
        label: "Beginner support",
        type: "textarea",
        required: true,
        placeholder: "Explain how first-time members are guided",
      },
      {
        name: "dietSupport",
        label: "Diet or nutrition support",
        type: "textarea",
        placeholder: "Do you provide meal guidance or consultations?",
      },
      {
        name: "specialFacilities",
        label: "Special facilities",
        type: "textarea",
        placeholder: "Steam, locker, shower, cardio zone, functional area",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing and offers",
    description: "Membership plans, joining fee, and active promotions.",
    fields: [
      {
        name: "monthlyPlan",
        label: "Monthly plan price",
        type: "text",
        required: true,
        placeholder: "₹1,999",
      },
      {
        name: "quarterlyPlan",
        label: "Quarterly plan price",
        type: "text",
        placeholder: "₹4,999",
      },
      {
        name: "halfYearlyPlan",
        label: "Half-yearly plan price",
        type: "text",
        placeholder: "₹8,999",
      },
      {
        name: "yearlyPlan",
        label: "Yearly plan price",
        type: "text",
        required: true,
        placeholder: "₹14,999",
      },
      {
        name: "joiningFee",
        label: "Joining fee",
        type: "text",
        placeholder: "₹500",
      },
      {
        name: "ptPricing",
        label: "Personal training pricing",
        type: "textarea",
        placeholder: "₹5,000 extra per month or custom package",
      },
      {
        name: "currentOffers",
        label: "Current offers",
        type: "textarea",
        required: true,
        placeholder: "Yearly plan discount, festive offer, referral offer",
      },
      {
        name: "freezePolicy",
        label: "Freeze or refund policy",
        type: "textarea",
        placeholder: "Membership freeze or refund rules",
      },
    ],
  },
  {
    id: "schedule",
    title: "Timings and schedule",
    description: "Daily gym timings, batch timing, and crowd pattern.",
    fields: [
      {
        name: "morningSlots",
        label: "Morning slots",
        type: "text",
        required: true,
        placeholder: "6 AM to 11 AM",
      },
      {
        name: "eveningSlots",
        label: "Evening slots",
        type: "text",
        required: true,
        placeholder: "4 PM to 10 PM",
      },
      {
        name: "classSchedule",
        label: "Class schedule",
        type: "textarea",
        placeholder: "HIIT at 7 AM, Zumba at 6 PM",
      },
      {
        name: "ptSlots",
        label: "Personal training slots",
        type: "text",
        placeholder: "By appointment only",
      },
      {
        name: "offDay",
        label: "Weekly off day",
        type: "text",
        placeholder: "Sunday afternoon",
      },
      {
        name: "peakHours",
        label: "Peak crowd hours",
        type: "text",
        placeholder: "6 PM to 9 PM",
      },
      {
        name: "lowCrowdHours",
        label: "Low crowd hours",
        type: "text",
        placeholder: "10 AM to 4 PM",
      },
    ],
  },
  {
    id: "trainers",
    title: "Trainer details",
    description: "Trainer names, roles, experience, and specialties.",
    fields: [
      {
        name: "trainer1Name",
        label: "Trainer 1 name",
        type: "text",
        required: true,
        placeholder: "Aman Verma",
      },
      {
        name: "trainer1Role",
        label: "Trainer 1 role",
        type: "text",
        required: true,
        placeholder: "Head Coach",
      },
      {
        name: "trainer1Experience",
        label: "Trainer 1 experience",
        type: "text",
        required: true,
        placeholder: "6 years",
      },
      {
        name: "trainer1Speciality",
        label: "Trainer 1 specialty",
        type: "text",
        required: true,
        placeholder: "Strength training and fat loss",
      },
      {
        name: "trainer1Bio",
        label: "Trainer 1 bio",
        type: "textarea",
        required: true,
        placeholder: "Small intro for the trainer section",
      },
      {
        name: "trainer2Name",
        label: "Trainer 2 name",
        type: "text",
        placeholder: "Priya Singh",
      },
      {
        name: "trainer2Role",
        label: "Trainer 2 role",
        type: "text",
        placeholder: "Yoga Coach",
      },
      {
        name: "trainer2Experience",
        label: "Trainer 2 experience",
        type: "text",
        placeholder: "4 years",
      },
      {
        name: "trainer2Speciality",
        label: "Trainer 2 specialty",
        type: "text",
        placeholder: "Mobility and yoga",
      },
      {
        name: "trainer2Bio",
        label: "Trainer 2 bio",
        type: "textarea",
        placeholder: "Small intro for the second trainer",
      },
    ],
  },
  {
    id: "socialProof",
    title: "Testimonials and trust",
    description: "Reviews, achievements, and proof of results.",
    fields: [
      {
        name: "review1Name",
        label: "Review 1 member name",
        type: "text",
        required: true,
        placeholder: "Rahul",
      },
      {
        name: "review1Text",
        label: "Review 1 text",
        type: "textarea",
        required: true,
        placeholder: "Short testimonial from a real member",
      },
      {
        name: "review2Name",
        label: "Review 2 member name",
        type: "text",
        placeholder: "Neha",
      },
      {
        name: "review2Text",
        label: "Review 2 text",
        type: "textarea",
        placeholder: "Second testimonial",
      },
      {
        name: "googleReviewLink",
        label: "Google review link",
        type: "url",
        placeholder: "https://g.page/...",
      },
      {
        name: "achievements",
        label: "Achievements or certifications",
        type: "textarea",
        placeholder: "Awards, certifications, milestones",
      },
      {
        name: "memberCount",
        label: "Approximate member count",
        type: "text",
        placeholder: "500+ members",
      },
    ],
  },
  {
    id: "socialMedia",
    title: "Social media and content",
    description: "Handles, content style, and offer promotions.",
    fields: [
      {
        name: "instagramUrl",
        label: "Instagram URL",
        type: "url",
        placeholder: "https://instagram.com/yourhandle",
      },
      {
        name: "facebookUrl",
        label: "Facebook URL",
        type: "url",
        placeholder: "https://facebook.com/yourpage",
      },
      {
        name: "youtubeUrl",
        label: "YouTube URL",
        type: "url",
        placeholder: "https://youtube.com/...",
      },
      {
        name: "whatsappCtaText",
        label: "WhatsApp CTA text",
        type: "text",
        placeholder: "Chat with us on WhatsApp",
      },
      {
        name: "socialOffers",
        label: "Promotions to use in social posts",
        type: "textarea",
        placeholder: "Monthly discounts, referral offers, trial offer",
      },
      {
        name: "contentThemes",
        label: "Content themes for posts",
        type: "textarea",
        placeholder: "Transformations, tips, trainer spotlight, offers",
      },
      {
        name: "eventsAndChallenges",
        label: "Events and challenges",
        type: "textarea",
        placeholder: "Fitness challenge, workshop, open house, competition",
      },
    ],
  },
  {
    id: "images",
    title: "Images and media",
    description: "Upload the core visuals needed for the website and posts.",
    fields: [
      {
        name: "logoImage",
        label: "Logo image",
        type: "image",
        required: true,
        helperText: "PNG or clear logo file if available.",
      },
      {
        name: "heroImage",
        label: "Hero section image",
        type: "image",
        required: true,
        helperText: "Best wide gym shot or strong brand image.",
      },
      {
        name: "galleryImages",
        label: "Gym gallery images",
        type: "image",
        required: true,
        multiple: true,
        helperText: "Upload the best gym area images.",
      },
      {
        name: "exteriorImage",
        label: "Gym exterior image",
        type: "image",
        helperText: "Front view or entrance shot.",
      },
      {
        name: "trainerPhotos",
        label: "Trainer photos",
        type: "image",
        required: true,
        multiple: true,
        helperText: "Portrait or action shots of trainers.",
      },
      {
        name: "testimonialPhotos",
        label: "Member transformation or testimonial photos",
        type: "image",
        multiple: true,
        helperText: "Only if permission is available.",
      },
      {
        name: "pricingPoster",
        label: "Pricing poster or membership creative",
        type: "image",
        helperText: "Optional promotional image.",
      },
      {
        name: "socialPostPack",
        label: "Existing social media creatives",
        type: "image",
        multiple: true,
        helperText: "Optional. Upload if available.",
      },
    ],
  },
  {
    id: "permissions",
    title: "Permissions and extra notes",
    description: "Final checks and anything else you want to share.",
    fields: [
      {
        name: "canUsePhotos",
        label: "Can we use uploaded photos on the website? (yes/no)",
        type: "text",
        required: true,
        placeholder: "yes",
      },
      {
        name: "canUseReviews",
        label: "Can we use reviews and member names? (yes/no)",
        type: "text",
        required: true,
        placeholder: "yes",
      },
      {
        name: "preferredContactMethod",
        label: "Preferred contact method",
        type: "text",
        required: true,
        placeholder: "Phone, WhatsApp, email",
      },
      {
        name: "mustAvoid",
        label: "Anything to avoid on the website",
        type: "textarea",
        placeholder: "Specific colors, wording, claims, or photos to avoid",
      },
      {
        name: "additionalNotes",
        label: "Additional notes",
        type: "textarea",
        placeholder: "Anything else we should know",
      },
    ],
  },
];

export function createEmptyFormState(): FormState {
  const output: FormState = {};

  for (const section of formSections) {
    for (const field of section.fields) {
      if (field.type !== "image") {
        output[field.name] = "";
      }
    }
  }

  return output;
}

export function isFieldAnswered(
  field: FormField,
  formData: FormState,
  uploads: UploadState
) {
  if (field.type === "image") {
    return (uploads[field.name]?.length || 0) > 0;
  }

  return (formData[field.name] || "").trim().length > 0;
}

export const totalRequiredFields = formSections.reduce((acc, section) => {
  return acc + section.fields.filter((field) => field.required).length;
}, 0);

export function getCompletion(formData: FormState, uploads: UploadState) {
  let answeredRequired = 0;

  for (const section of formSections) {
    for (const field of section.fields) {
      if (!field.required) continue;
      if (isFieldAnswered(field, formData, uploads)) {
        answeredRequired += 1;
      }
    }
  }

  const percent = Math.round((answeredRequired / totalRequiredFields) * 100);

  return {
    answeredRequired,
    totalRequired: totalRequiredFields,
    percent,
    left: Math.max(0, 100 - percent),
  };
}

export function getSectionCompletion(
  section: FormSection,
  formData: FormState,
  uploads: UploadState
) {
  const requiredFields = section.fields.filter((field) => field.required);
  const fieldsToTrack = requiredFields.length > 0 ? requiredFields : section.fields;

  const answered = fieldsToTrack.filter((field) =>
    isFieldAnswered(field, formData, uploads)
  ).length;

  const total = fieldsToTrack.length;
  const percent = total === 0 ? 0 : Math.round((answered / total) * 100);

  return {
    answered,
    total,
    percent,
  };
}