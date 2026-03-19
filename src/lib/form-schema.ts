export type FieldType =
  | "text"
  | "textarea"
  | "email"
  | "tel"
  | "url"
  | "number"
  | "image"
  | "select"
  | "radio"
  | "checkbox-group";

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

export type FieldOption = {
  label: string;
  value: string;
  description?: string;
};

export type ShowWhen = {
  field: string;
  equals?: string;
  equalsAny?: string[];
  includes?: string;
};

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  helperText?: string;
  multiple?: boolean;
  options?: FieldOption[];
  showWhen?: ShowWhen;
  trackInProgress?: boolean;
}

export interface FormSection {
  id: string;
  title: string;
  description: string;
  fields: FormField[];
}

const currentYear = new Date().getFullYear();

const yesNoOptions: FieldOption[] = [
  { label: "Yes", value: "yes" },
  { label: "No", value: "no" },
];

const ctaOptions: FieldOption[] = [
  { label: "WhatsApp", value: "whatsapp" },
  { label: "Call now", value: "call" },
  { label: "Book trial", value: "book-trial" },
  { label: "Visit gym", value: "visit-gym" },
  { label: "Get callback", value: "callback" },
];

const locationCountOptions: FieldOption[] = [
  { label: "1 location", value: "1" },
  { label: "2 locations", value: "2" },
  { label: "3 locations", value: "3" },
  { label: "4 locations", value: "4" },
  { label: "5 locations", value: "5" },
];

const trainerCountOptions: FieldOption[] = [
  { label: "1 trainer", value: "1" },
  { label: "2 trainers", value: "2" },
  { label: "3 trainers", value: "3" },
  { label: "4 trainers", value: "4" },
  { label: "5 trainers", value: "5" },
  { label: "6 trainers", value: "6" },
];

const reviewCountOptions: FieldOption[] = [
  { label: "1 review", value: "1" },
  { label: "2 reviews", value: "2" },
  { label: "3 reviews", value: "3" },
  { label: "4 reviews", value: "4" },
  { label: "5 reviews", value: "5" },
  { label: "6 reviews", value: "6" },
];

const yearOptions: FieldOption[] = Array.from({ length: 25 }, (_, index) => {
  const year = String(currentYear - index);
  return { label: year, value: year };
});

const contactMethodOptions: FieldOption[] = [
  { label: "Phone call", value: "phone-call" },
  { label: "WhatsApp", value: "whatsapp" },
  { label: "SMS", value: "sms" },
  { label: "Email", value: "email" },
  { label: "Walk-in visit", value: "walk-in" },
  { label: "Instagram DM", value: "instagram-dm" },
  { label: "Facebook DM", value: "facebook-dm" },
  { label: "Google Maps", value: "google-maps" },
  { label: "Google Business Profile", value: "gmb" },
  { label: "Website form", value: "website-form" },
  { label: "Phone callback", value: "callback" },
  { label: "Referral", value: "referral" },
  { label: "Justdial", value: "justdial" },
  { label: "YouTube", value: "youtube" },
  { label: "LinkedIn", value: "linkedin" },
  { label: "Telegram", value: "telegram" },
  { label: "Local listing", value: "local-listing" },
  { label: "Direct visit from street", value: "street-walkin" },
];

const parkingOptions: FieldOption[] = [
  { label: "No parking", value: "none" },
  { label: "Bike parking", value: "bike" },
  { label: "Car parking", value: "car" },
  { label: "Bike and car parking", value: "both" },
  { label: "Limited parking", value: "limited" },
  { label: "Street parking nearby", value: "street" },
];

const timingBlockOptions: FieldOption[] = [
  { label: "Morning", value: "morning" },
  { label: "Day", value: "day" },
  { label: "Evening", value: "evening" },
  { label: "Night", value: "night" },
];

const peakHourOptions: FieldOption[] = [
  { label: "6 AM - 8 AM", value: "6-8-am" },
  { label: "8 AM - 10 AM", value: "8-10-am" },
  { label: "10 AM - 12 PM", value: "10-12-pm" },
  { label: "12 PM - 4 PM", value: "12-4-pm" },
  { label: "4 PM - 6 PM", value: "4-6-pm" },
  { label: "6 PM - 8 PM", value: "6-8-pm" },
  { label: "8 PM - 10 PM", value: "8-10-pm" },
  { label: "No fixed peak hours", value: "no-fixed-peak" },
];

const lowCrowdOptions: FieldOption[] = [
  { label: "6 AM - 8 AM", value: "6-8-am" },
  { label: "8 AM - 10 AM", value: "8-10-am" },
  { label: "10 AM - 12 PM", value: "10-12-pm" },
  { label: "12 PM - 4 PM", value: "12-4-pm" },
  { label: "4 PM - 6 PM", value: "4-6-pm" },
  { label: "6 PM - 8 PM", value: "6-8-pm" },
  { label: "8 PM - 10 PM", value: "8-10-pm" },
  { label: "No fixed low-crowd time", value: "no-fixed-low-crowd" },
];

const equipmentCountOptions: FieldOption[] = [
  { label: "Under 20", value: "under-20" },
  { label: "20 to 40", value: "20-40" },
  { label: "40 to 60", value: "40-60" },
  { label: "60 to 100", value: "60-100" },
  { label: "100+", value: "100-plus" },
];

const equipmentTypeOptions: FieldOption[] = [
  { label: "Free weights", value: "free-weights" },
  { label: "Dumbbells", value: "dumbbells" },
  { label: "Barbells", value: "barbells" },
  { label: "Benches", value: "benches" },
  { label: "Squat rack", value: "squat-rack" },
  { label: "Cable machine", value: "cable-machine" },
  { label: "Treadmills", value: "treadmills" },
  { label: "Cycles", value: "cycles" },
  { label: "Rowers", value: "rowers" },
  { label: "Functional tools", value: "functional-tools" },
  { label: "Stretch area", value: "stretch-area" },
];

const memberCountOptions: FieldOption[] = [
  { label: "Under 100", value: "under-100" },
  { label: "100 to 300", value: "100-300" },
  { label: "300 to 500", value: "300-500" },
  { label: "500 to 1000", value: "500-1000" },
  { label: "1000+", value: "1000-plus" },
];

const whoShouldJoinOptions: FieldOption[] = [
  { label: "Beginners", value: "beginners" },
  { label: "Weight loss", value: "weight-loss" },
  { label: "Muscle gain", value: "muscle-gain" },
  { label: "Working professionals", value: "working-professionals" },
  { label: "Women", value: "women" },
  { label: "Students", value: "students" },
  { label: "Serious lifters", value: "serious-lifters" },
  { label: "General fitness", value: "general-fitness" },
  { label: "Athletes", value: "athletes" },
  { label: "Senior members", value: "senior-members" },
];

const facilityOptions: FieldOption[] = [
  { label: "Cardio zone", value: "cardio-zone" },
  { label: "Strength zone", value: "strength-zone" },
  { label: "Functional training area", value: "functional-area" },
  { label: "Stretch area", value: "stretch-area" },
  { label: "Locker", value: "locker" },
  { label: "Shower", value: "shower" },
  { label: "Reception", value: "reception" },
  { label: "Personal training support", value: "pt-support" },
  { label: "Guided sessions", value: "guided-sessions" },
  { label: "Air conditioning", value: "ac" },
  { label: "Music system", value: "music-system" },
  { label: "Water facility", value: "water-facility" },
];

const programOptions: FieldOption[] = [
  { label: "Weight loss", value: "weight-loss" },
  { label: "Muscle gain", value: "muscle-gain" },
  { label: "Strength training", value: "strength-training" },
  { label: "General fitness", value: "general-fitness" },
  { label: "Personal training", value: "personal-training" },
  { label: "Functional training", value: "functional-training" },
  { label: "HIIT", value: "hiit" },
  { label: "Yoga", value: "yoga" },
  { label: "Zumba", value: "zumba" },
  { label: "Body transformation", value: "body-transformation" },
  { label: "Mobility", value: "mobility" },
  { label: "Athletic performance", value: "athletic-performance" },
];

const beginnerSupportOptions: FieldOption[] = [
  { label: "Yes, full support", value: "full-support" },
  { label: "Yes, basic support", value: "basic-support" },
  { label: "Only with trainer package", value: "trainer-package-only" },
  { label: "No fixed beginner support", value: "no-fixed-support" },
];

const groupClassOptions: FieldOption[] = [
  { label: "HIIT", value: "hiit" },
  { label: "Yoga", value: "yoga" },
  { label: "Zumba", value: "zumba" },
  { label: "Cross training", value: "cross-training" },
  { label: "Mobility", value: "mobility" },
  { label: "Functional group training", value: "functional-group" },
  { label: "Core workout", value: "core" },
  { label: "No group classes", value: "no-group-classes" },
];

const dietSupportOptions: FieldOption[] = [
  { label: "No diet support", value: "none" },
  { label: "Basic guidance", value: "basic" },
  { label: "Trainer-led support", value: "trainer-led" },
  { label: "Full nutrition support", value: "full-nutrition" },
];

const policyOptions: FieldOption[] = [
  { label: "No pause or refund", value: "none" },
  { label: "Pause only", value: "pause-only" },
  { label: "Refund only", value: "refund-only" },
  { label: "Pause and refund both", value: "both" },
  { label: "Case-by-case", value: "case-by-case" },
];

const trainerRoleOptions: FieldOption[] = [
  { label: "Head coach", value: "head-coach" },
  { label: "Strength coach", value: "strength-coach" },
  { label: "Fat loss coach", value: "fat-loss-coach" },
  { label: "General trainer", value: "general-trainer" },
  { label: "Yoga coach", value: "yoga-coach" },
  { label: "Functional trainer", value: "functional-trainer" },
  { label: "Personal trainer", value: "personal-trainer" },
];

const trainerSpecialtyOptions: FieldOption[] = [
  { label: "Strength", value: "strength" },
  { label: "Fat loss", value: "fat-loss" },
  { label: "Muscle gain", value: "muscle-gain" },
  { label: "Mobility", value: "mobility" },
  { label: "Functional fitness", value: "functional-fitness" },
  { label: "Beginner coaching", value: "beginner-coaching" },
  { label: "Cardio conditioning", value: "cardio-conditioning" },
  { label: "Athletic performance", value: "athletic-performance" },
];

const trainerAvailabilityOptions: FieldOption[] = [
  { label: "Morning", value: "morning" },
  { label: "Day", value: "day" },
  { label: "Evening", value: "evening" },
  { label: "Night", value: "night" },
  { label: "By appointment", value: "by-appointment" },
];

const slotRangeOptions: FieldOption[] = [
  { label: "Not applicable", value: "na" },
  { label: "5 AM - 8 AM", value: "5-8-am" },
  { label: "6 AM - 10 AM", value: "6-10-am" },
  { label: "6 AM - 11 AM", value: "6-11-am" },
  { label: "7 AM - 11 AM", value: "7-11-am" },
  { label: "10 AM - 4 PM", value: "10-4-pm" },
  { label: "11 AM - 4 PM", value: "11-4-pm" },
  { label: "4 PM - 8 PM", value: "4-8-pm" },
  { label: "4 PM - 10 PM", value: "4-10-pm" },
  { label: "5 PM - 10 PM", value: "5-10-pm" },
  { label: "8 PM - 11 PM", value: "8-11-pm" },
  { label: "24 hours", value: "24-hours" },
];

const weekdayOptions: FieldOption[] = [
  { label: "No weekly off", value: "none" },
  { label: "Monday", value: "monday" },
  { label: "Tuesday", value: "tuesday" },
  { label: "Wednesday", value: "wednesday" },
  { label: "Thursday", value: "thursday" },
  { label: "Friday", value: "friday" },
  { label: "Saturday", value: "saturday" },
  { label: "Sunday", value: "sunday" },
];

const bestTimeOptions: FieldOption[] = [
  { label: "Early morning", value: "early-morning" },
  { label: "Morning", value: "morning" },
  { label: "Day time", value: "day" },
  { label: "Evening", value: "evening" },
  { label: "Night", value: "night" },
  { label: "Low crowd hours", value: "low-crowd" },
  { label: "Peak hours", value: "peak-hours" },
  { label: "No fixed recommendation", value: "no-fixed-recommendation" },
];

const reviewTagOptions: FieldOption[] = [
  { label: "Beginner", value: "beginner" },
  { label: "Strength", value: "strength" },
  { label: "Fat loss", value: "fat-loss" },
  { label: "Muscle gain", value: "muscle-gain" },
  { label: "Mobility", value: "mobility" },
  { label: "General fitness", value: "general-fitness" },
];

const platformOptions: FieldOption[] = [
  { label: "Instagram", value: "instagram" },
  { label: "Facebook", value: "facebook" },
  { label: "YouTube", value: "youtube" },
  { label: "Google reviews", value: "google-reviews" },
  { label: "Google Business Profile", value: "gmb" },
  { label: "Justdial", value: "justdial" },
  { label: "Reddit", value: "reddit" },
  { label: "LinkedIn", value: "linkedin" },
  { label: "Other listing", value: "other-listing" },
];

const stylePreferenceOptions: FieldOption[] = [
  { label: "Modern", value: "modern" },
  { label: "Premium", value: "premium" },
  { label: "Simple", value: "simple" },
  { label: "Energetic", value: "energetic" },
  { label: "Minimal", value: "minimal" },
  { label: "Bold", value: "bold" },
  { label: "Professional", value: "professional" },
];

const photoChecklistOptions: FieldOption[] = [
  { label: "Gym was cleaned before photos", value: "cleaned-gym" },
  { label: "All lights were on", value: "lights-on" },
  { label: "Used natural light where possible", value: "natural-light" },
  { label: "No heavy filters used", value: "no-heavy-filters" },
  { label: "Wide website photos were taken", value: "wide-photos" },
  { label: "Portrait trainer photos were taken", value: "trainer-portraits" },
  { label: "Square or vertical social photos were taken", value: "social-format" },
  { label: "Faces are clear in the photos", value: "clear-faces" },
];

const beforeSubmitOptions: FieldOption[] = [
  { label: "Phone number checked", value: "phone-checked" },
  { label: "WhatsApp number checked", value: "whatsapp-checked" },
  { label: "Map link checked", value: "map-checked" },
  { label: "Logo uploaded", value: "logo-uploaded" },
  { label: "At least one trainer added", value: "trainer-added" },
  { label: "At least one review added", value: "review-added" },
  { label: "Main gym photos uploaded", value: "main-photos-uploaded" },
];

function countShowWhen(field: string, min: number, max: number) {
  return {
    field,
    equalsAny: Array.from({ length: max - min + 1 }, (_, index) =>
      String(index + min)
    ),
  } as ShowWhen;
}

function makeLocationFields(index: number): FormField[] {
  const showWhen = index === 1 ? undefined : countShowWhen("locationCount", index, 5);
  const labelPrefix = `Location ${index}`;

  return [
    {
      name: `location${index}Name`,
      label: `${labelPrefix} name`,
      type: "text",
      placeholder: index === 1 ? "Head office or main branch" : `Branch ${index} name`,
      showWhen,
    },
    {
      name: `location${index}Address`,
      label: `${labelPrefix} full address`,
      type: "textarea",
      placeholder: `Full address for ${labelPrefix.toLowerCase()}`,
      showWhen,
    },
    {
      name: `location${index}MapLink`,
      label: `${labelPrefix} Google Maps link`,
      type: "url",
      placeholder: "https://maps.google.com/...",
      showWhen,
    },
    {
      name: `location${index}WeekdayBlocks`,
      label: `${labelPrefix} weekday timing blocks`,
      type: "checkbox-group",
      options: timingBlockOptions,
      showWhen,
    },
    {
      name: `location${index}WeekdayTimingText`,
      label: `${labelPrefix} weekday exact timing`,
      type: "text",
      placeholder: "Example: 6 AM to 10 PM",
      showWhen,
    },
    {
      name: `location${index}WeekendBlocks`,
      label: `${labelPrefix} weekend timing blocks`,
      type: "checkbox-group",
      options: timingBlockOptions,
      showWhen,
    },
    {
      name: `location${index}WeekendTimingText`,
      label: `${labelPrefix} weekend exact timing`,
      type: "text",
      placeholder: "Example: 7 AM to 8 PM",
      showWhen,
    },
    {
      name: `location${index}PeakHours`,
      label: `${labelPrefix} peak hours`,
      type: "select",
      options: peakHourOptions,
      placeholder: "Choose peak hours",
      showWhen,
    },
    {
      name: `location${index}Notes`,
      label: `${labelPrefix} extra notes`,
      type: "textarea",
      placeholder: "Anything else about this location?",
      showWhen,
    },
  ];
}

function makeTrainerFields(index: number): FormField[] {
  const showWhen =
    index === 1 ? undefined : countShowWhen("trainerProfileCount", index, 6);
  const labelPrefix = `Trainer ${index}`;

  return [
    {
      name: `trainer${index}Name`,
      label: `${labelPrefix} name`,
      type: "text",
      placeholder: index === 1 ? "Arjun Verma" : `Trainer ${index} name`,
      showWhen,
    },
    {
      name: `trainer${index}Role`,
      label: `${labelPrefix} role`,
      type: "select",
      options: trainerRoleOptions,
      placeholder: "Choose role",
      showWhen,
    },
    {
      name: `trainer${index}Experience`,
      label: `${labelPrefix} experience`,
      type: "text",
      placeholder: "Example: 5 years",
      showWhen,
    },
    {
      name: `trainer${index}Specialty`,
      label: `${labelPrefix} specialty`,
      type: "checkbox-group",
      options: trainerSpecialtyOptions,
      showWhen,
    },
    {
      name: `trainer${index}ShortBio`,
      label: `${labelPrefix} short bio`,
      type: "textarea",
      placeholder: "Write a short intro in simple language.",
      showWhen,
    },
    {
      name: `trainer${index}Certifications`,
      label: `${labelPrefix} certifications`,
      type: "text",
      placeholder: "Optional certifications",
      showWhen,
    },
    {
      name: `trainer${index}Availability`,
      label: `${labelPrefix} availability`,
      type: "checkbox-group",
      options: trainerAvailabilityOptions,
      showWhen,
    },
    {
      name: `trainer${index}Notes`,
      label: `${labelPrefix} extra notes`,
      type: "textarea",
      placeholder: "Anything else about this trainer?",
      showWhen,
    },
  ];
}

function makeReviewFields(index: number): FormField[] {
  const showWhen = index === 1 ? undefined : countShowWhen("reviewCount", index, 6);
  const labelPrefix = `Review ${index}`;

  return [
    {
      name: `review${index}Name`,
      label: `${labelPrefix} member name`,
      type: "text",
      placeholder: index === 1 ? "Rahul" : `Review ${index} name`,
      showWhen,
    },
    {
      name: `review${index}Text`,
      label: `${labelPrefix} text`,
      type: "textarea",
      placeholder: "Write the actual review in simple language.",
      showWhen,
    },
    {
      name: `review${index}Tag`,
      label: `${labelPrefix} tag`,
      type: "select",
      options: reviewTagOptions,
      placeholder: "Choose tag",
      showWhen,
    },
    {
      name: `review${index}Result`,
      label: `${labelPrefix} result or goal`,
      type: "text",
      placeholder: "Example: Fat loss, strength, beginner confidence",
      showWhen,
    },
  ];
}

export const formSections: FormSection[] = [
  {
    id: "brandBasics",
    title: "Brand basics",
    description: "Start with the main brand details we should use on the website.",
    fields: [
      {
        name: "brandName",
        label: "Brand name",
        type: "text",
        placeholder: "Samz Fitness Hub",
      },
      {
        name: "tagline",
        label: "Tagline or one-line message",
        type: "text",
        placeholder: "Train stronger. Live better.",
      },
      {
        name: "shortIntro",
        label: "Write 2 to 3 lines about your gym",
        type: "textarea",
        placeholder: "Simple intro about the gym.",
      },
      {
        name: "fullAbout",
        label: "Write the full gym story or about section",
        type: "textarea",
        placeholder: "Tell us more about your gym, mission, and style.",
      },
      {
        name: "city",
        label: "City",
        type: "text",
        placeholder: "Pune",
      },
      {
        name: "headOfficeArea",
        label: "Area or locality for head office",
        type: "text",
        placeholder: "Kharadi",
      },
      {
        name: "yearStarted",
        label: "Year started",
        type: "select",
        options: yearOptions,
        placeholder: "Choose year",
      },
      {
        name: "ownerName",
        label: "Owner name",
        type: "text",
        placeholder: "Rohan Sharma",
      },
      {
        name: "whatMakesDifferent",
        label: "What makes your gym different?",
        type: "checkbox-group",
        options: [
          { label: "Beginner friendly", value: "beginner-friendly" },
          { label: "Personal attention", value: "personal-attention" },
          { label: "Certified trainers", value: "certified-trainers" },
          { label: "Strong equipment setup", value: "strong-equipment" },
          { label: "Women friendly", value: "women-friendly" },
          { label: "Affordable plans", value: "affordable-plans" },
          { label: "Flexible timings", value: "flexible-timings" },
          { label: "Body transformation support", value: "body-transformation" },
        ],
      },
      {
        name: "mainCtaChoice",
        label: "Main action button on the website",
        type: "radio",
        options: ctaOptions,
      },
      {
        name: "brandBasicsNotes",
        label: "Extra notes for brand basics",
        type: "textarea",
        placeholder: "Add anything else you want us to know about the brand.",
      },
    ],
  },
  {
    id: "contactLocations",
    title: "Contact and locations",
    description: "Add contact details and branch details. Fill only what you have right now.",
    fields: [
      {
        name: "primaryPhone",
        label: "Main phone number",
        type: "tel",
        placeholder: "9876543210",
      },
      {
        name: "whatsappSameAsPhone",
        label: "Is WhatsApp number the same as phone number?",
        type: "radio",
        options: yesNoOptions,
      },
      {
        name: "whatsappNumber",
        label: "WhatsApp number",
        type: "tel",
        placeholder: "9876543210",
      },
      {
        name: "businessEmail",
        label: "Business email",
        type: "email",
        placeholder: "team@samzfitnesshub.com",
      },
      {
        name: "bestContactMethods",
        label: "Best contact methods",
        type: "checkbox-group",
        options: contactMethodOptions,
        helperText: "Choose all methods that actually work for your gym.",
      },
      {
        name: "parkingAvailability",
        label: "Parking availability",
        type: "select",
        options: parkingOptions,
        placeholder: "Choose parking option",
      },
      {
        name: "parkingDetails",
        label: "Parking details",
        type: "textarea",
        placeholder: "Example: bike parking available, limited car parking.",
        showWhen: {
          field: "parkingAvailability",
          equalsAny: ["bike", "car", "both", "limited", "street"],
        },
      },
      {
        name: "locationCount",
        label: "How many locations do you want to add?",
        type: "select",
        options: locationCountOptions,
        placeholder: "Choose location count",
      },
      ...makeLocationFields(1),
      ...makeLocationFields(2),
      ...makeLocationFields(3),
      ...makeLocationFields(4),
      ...makeLocationFields(5),
      {
        name: "contactLocationsNotes",
        label: "Extra notes for contact and locations",
        type: "textarea",
        placeholder: "Anything else about branches, maps, or contact flow?",
      },
    ],
  },
  {
    id: "homepageHighlights",
    title: "Homepage highlights",
    description: "These details help us build the homepage, stats, and facility sections.",
    fields: [
      {
        name: "homepageHeadline",
        label: "Main heading for the homepage",
        type: "text",
        placeholder: "Build strength with expert coaching",
      },
      {
        name: "homepageSubheadline",
        label: "Small text under the main heading",
        type: "textarea",
        placeholder: "Tell visitors what they can expect from your gym.",
      },
      {
        name: "primaryButtonText",
        label: "Main button on homepage",
        type: "select",
        options: ctaOptions,
        placeholder: "Choose main button",
      },
      {
        name: "secondaryButtonText",
        label: "Second button on homepage",
        type: "select",
        options: [
          { label: "View plans", value: "view-plans" },
          { label: "See trainers", value: "see-trainers" },
          { label: "Visit location", value: "visit-location" },
          { label: "Book trial", value: "book-trial" },
          { label: "Learn more", value: "learn-more" },
        ],
        placeholder: "Choose second button",
      },
      {
        name: "trialOfferText",
        label: "Trial offer text",
        type: "text",
        placeholder: "3-day free trial available",
      },
      {
        name: "trustLine",
        label: "Small trust line",
        type: "text",
        placeholder: "500+ happy members",
      },
      {
        name: "equipmentCount",
        label: "Number of equipment",
        type: "select",
        options: equipmentCountOptions,
        placeholder: "Choose equipment count",
      },
      {
        name: "equipmentTypes",
        label: "Equipment types",
        type: "checkbox-group",
        options: equipmentTypeOptions,
      },
      {
        name: "trainerProfileCount",
        label: "How many trainer profiles do you want to add now?",
        type: "select",
        options: trainerCountOptions,
        placeholder: "Choose trainer count",
      },
      {
        name: "memberCount",
        label: "Approximate member count",
        type: "select",
        options: memberCountOptions,
        placeholder: "Choose member count",
      },
      {
        name: "freeTrialAvailable",
        label: "Do you offer a free trial?",
        type: "radio",
        options: yesNoOptions,
      },
      {
        name: "whoShouldJoin",
        label: "Who should join this gym?",
        type: "checkbox-group",
        options: whoShouldJoinOptions,
      },
      {
        name: "facilitiesList",
        label: "Facilities list",
        type: "checkbox-group",
        options: facilityOptions,
      },
      {
        name: "facilitiesExtraNotes",
        label: "Facility notes",
        type: "textarea",
        placeholder: "Add short notes if any facility needs explanation.",
      },
      {
        name: "homepageHighlightsNotes",
        label: "Extra notes for homepage highlights",
        type: "textarea",
        placeholder: "Anything else you want on the homepage?",
      },
    ],
  },
  {
    id: "programsPricing",
    title: "Programs and pricing",
    description: "Keep it simple. Choose options first and add text only where needed.",
    fields: [
      {
        name: "mainProgramsOffered",
        label: "Training programs offered",
        type: "checkbox-group",
        options: programOptions,
      },
      {
        name: "bestFor",
        label: "This gym is best for",
        type: "checkbox-group",
        options: whoShouldJoinOptions,
      },
      {
        name: "beginnerSupportMode",
        label: "How do you help new members get started?",
        type: "radio",
        options: beginnerSupportOptions,
      },
      {
        name: "beginnerSupportDetails",
        label: "Beginner support details",
        type: "textarea",
        placeholder: "Explain how you guide beginners.",
        showWhen: {
          field: "beginnerSupportMode",
          equalsAny: ["full-support", "basic-support", "trainer-package-only"],
        },
      },
      {
        name: "monthlyPlan",
        label: "Monthly plan price",
        type: "text",
        placeholder: "Rs 1,999",
      },
      {
        name: "quarterlyPlan",
        label: "Quarterly plan price",
        type: "text",
        placeholder: "Rs 4,999",
      },
      {
        name: "halfYearlyPlan",
        label: "Half-yearly plan price",
        type: "text",
        placeholder: "Rs 8,999",
      },
      {
        name: "yearlyPlan",
        label: "Yearly plan price",
        type: "text",
        placeholder: "Rs 14,999",
      },
      {
        name: "joiningFee",
        label: "Joining fee",
        type: "text",
        placeholder: "Rs 500",
      },
      {
        name: "offersPersonalTraining",
        label: "Do you offer personal training?",
        type: "radio",
        options: yesNoOptions,
      },
      {
        name: "personalTrainingPricing",
        label: "Personal training details and price",
        type: "textarea",
        placeholder: "Explain package, timing, and charges.",
        showWhen: { field: "offersPersonalTraining", equals: "yes" },
      },
      {
        name: "groupClasses",
        label: "Group classes",
        type: "checkbox-group",
        options: groupClassOptions,
      },
      {
        name: "dietSupport",
        label: "Diet support",
        type: "select",
        options: dietSupportOptions,
        placeholder: "Choose diet support option",
      },
      {
        name: "currentOfferOrDiscount",
        label: "Current offer or discount",
        type: "textarea",
        placeholder: "Example: yearly discount, free trial, referral offer.",
      },
      {
        name: "refundFreezePolicy",
        label: "Membership pause or refund policy",
        type: "select",
        options: policyOptions,
        placeholder: "Choose policy option",
      },
      {
        name: "refundFreezeDetails",
        label: "Policy details",
        type: "textarea",
        placeholder: "Add extra details if needed.",
        showWhen: {
          field: "refundFreezePolicy",
          equalsAny: ["pause-only", "refund-only", "both", "case-by-case"],
        },
      },
      {
        name: "programsPricingNotes",
        label: "Extra notes for programs and pricing",
        type: "textarea",
        placeholder: "Anything else about plans, classes, or packages?",
      },
    ],
  },
  {
    id: "trainersTimings",
    title: "Trainers and timings",
    description: "Use the options first. Add text only where needed.",
    fields: [
      ...makeTrainerFields(1),
      ...makeTrainerFields(2),
      ...makeTrainerFields(3),
      ...makeTrainerFields(4),
      ...makeTrainerFields(5),
      ...makeTrainerFields(6),
      {
        name: "morningSlots",
        label: "Morning timings",
        type: "select",
        options: slotRangeOptions,
        placeholder: "Choose morning timing",
      },
      {
        name: "daySlots",
        label: "Day timings",
        type: "select",
        options: slotRangeOptions,
        placeholder: "Choose day timing",
      },
      {
        name: "eveningSlots",
        label: "Evening timings",
        type: "select",
        options: slotRangeOptions,
        placeholder: "Choose evening timing",
      },
      {
        name: "nightSlots",
        label: "Night timings",
        type: "select",
        options: slotRangeOptions,
        placeholder: "Choose night timing",
      },
      {
        name: "personalTrainingTiming",
        label: "Personal training timing",
        type: "select",
        options: [
          { label: "Morning only", value: "morning-only" },
          { label: "Evening only", value: "evening-only" },
          { label: "Morning and evening", value: "morning-evening" },
          { label: "By appointment", value: "by-appointment" },
        ],
        placeholder: "Choose PT timing",
      },
      {
        name: "weeklyOffDay",
        label: "Weekly off day",
        type: "select",
        options: weekdayOptions,
        placeholder: "Choose weekly off day",
      },
      {
        name: "peakHours",
        label: "Most crowded time",
        type: "select",
        options: peakHourOptions,
        placeholder: "Choose peak hours",
      },
      {
        name: "lowCrowdHours",
        label: "Least crowded time",
        type: "select",
        options: lowCrowdOptions,
        placeholder: "Choose low crowd hours",
      },
      {
        name: "classSchedule",
        label: "Class schedule",
        type: "textarea",
        placeholder: "Example: HIIT at 7 AM, Zumba at 6 PM.",
      },
      {
        name: "bestTimeForBeginners",
        label: "Best time for beginners",
        type: "select",
        options: bestTimeOptions,
        placeholder: "Choose recommendation",
      },
      {
        name: "bestTimeForWeightLoss",
        label: "Best time for weight loss training",
        type: "select",
        options: bestTimeOptions,
        placeholder: "Choose recommendation",
      },
      {
        name: "bestTimeForStrength",
        label: "Best time for strength training",
        type: "select",
        options: bestTimeOptions,
        placeholder: "Choose recommendation",
      },
      {
        name: "trainersTimingsNotes",
        label: "Extra notes for trainers and timings",
        type: "textarea",
        placeholder: "Anything else about trainers, shifts, or availability?",
      },
    ],
  },
  {
    id: "reviewsSocialLinks",
    title: "Reviews, social links, FAQ, and onboarding",
    description: "Choose the platforms you use. Their link fields will open below.",
    fields: [
      {
        name: "reviewCount",
        label: "How many reviews do you want to add now?",
        type: "select",
        options: reviewCountOptions,
        placeholder: "Choose review count",
      },
      ...makeReviewFields(1),
      ...makeReviewFields(2),
      ...makeReviewFields(3),
      ...makeReviewFields(4),
      ...makeReviewFields(5),
      ...makeReviewFields(6),
      {
        name: "platformsUsed",
        label: "Which platforms do you already use?",
        type: "checkbox-group",
        options: platformOptions,
      },
      {
        name: "instagramLink",
        label: "Instagram link",
        type: "url",
        placeholder: "https://instagram.com/yourhandle",
        showWhen: { field: "platformsUsed", includes: "instagram" },
      },
      {
        name: "facebookLink",
        label: "Facebook link",
        type: "url",
        placeholder: "https://facebook.com/yourpage",
        showWhen: { field: "platformsUsed", includes: "facebook" },
      },
      {
        name: "youtubeLink",
        label: "YouTube link",
        type: "url",
        placeholder: "https://youtube.com/...",
        showWhen: { field: "platformsUsed", includes: "youtube" },
      },
      {
        name: "googleReviewLink",
        label: "Google review link",
        type: "url",
        placeholder: "https://g.page/...",
        showWhen: { field: "platformsUsed", includes: "google-reviews" },
      },
      {
        name: "googleBusinessProfileLink",
        label: "Google Business Profile link",
        type: "url",
        placeholder: "https://business.google.com/...",
        showWhen: { field: "platformsUsed", includes: "gmb" },
      },
      {
        name: "justdialLink",
        label: "Justdial link",
        type: "url",
        placeholder: "https://www.justdial.com/...",
        showWhen: { field: "platformsUsed", includes: "justdial" },
      },
      {
        name: "redditLink",
        label: "Reddit link",
        type: "url",
        placeholder: "https://reddit.com/...",
        showWhen: { field: "platformsUsed", includes: "reddit" },
      },
      {
        name: "linkedinLink",
        label: "LinkedIn link",
        type: "url",
        placeholder: "https://linkedin.com/...",
        showWhen: { field: "platformsUsed", includes: "linkedin" },
      },
      {
        name: "otherListingLink",
        label: "Other listing link",
        type: "url",
        placeholder: "Optional extra link",
        showWhen: { field: "platformsUsed", includes: "other-listing" },
      },
      {
        name: "achievementsAndCertifications",
        label: "Achievements or certifications",
        type: "textarea",
        placeholder: "Write any award, certificate, or milestone.",
      },
      {
        name: "faqQuestions",
        label: "Most common questions people ask before joining",
        type: "textarea",
        placeholder: "Write 5 to 8 common questions if possible.",
      },
      {
        name: "howToStartSteps",
        label: "How should a new member get started?",
        type: "textarea",
        placeholder: "Example: call us, visit the gym, take a trial, choose a plan.",
      },
      {
        name: "reviewsSocialNotes",
        label: "Extra notes for reviews and social links",
        type: "textarea",
        placeholder: "Anything else about reviews, links, or onboarding?",
      },
    ],
  },
  {
    id: "imagesUpload",
    title: "Photos and uploads",
    description: "Upload clear photos. Wide photos work best for the website. Square or vertical photos help for social media.",
    fields: [
      {
        name: "logoImage",
        label: "Logo",
        type: "image",
        helperText: "Upload a clear logo file. PNG is best.",
      },
      {
        name: "heroImage",
        label: "Main homepage photo",
        type: "image",
        helperText: "Use one strong wide photo that clearly shows the gym.",
      },
      {
        name: "gymEntranceImage",
        label: "Gym entrance photo",
        type: "image",
        helperText: "Take one clean front photo of the entrance.",
      },
      {
        name: "receptionImage",
        label: "Reception or front desk photo",
        type: "image",
        helperText: "Optional. Upload only if it looks clean and presentable.",
      },
      {
        name: "galleryImages",
        label: "Full gym gallery photos",
        type: "image",
        multiple: true,
        helperText: "Take wide photos of the full gym space.",
      },
      {
        name: "cardioZoneImages",
        label: "Cardio area photos",
        type: "image",
        multiple: true,
        helperText: "Show treadmills, cycles, and the cardio area clearly.",
      },
      {
        name: "strengthZoneImages",
        label: "Strength area photos",
        type: "image",
        multiple: true,
        helperText: "Show racks, benches, dumbbells, barbells, and machines.",
      },
      {
        name: "trainerPortraitPhotos",
        label: "Trainer portrait photos",
        type: "image",
        multiple: true,
        helperText: "Take one clear portrait photo of each trainer.",
      },
      {
        name: "trainerActionPhotos",
        label: "Trainer action photos",
        type: "image",
        multiple: true,
        helperText: "Take trainer photos while helping or coaching a member.",
      },
      {
        name: "memberWorkoutPhotos",
        label: "Member workout photos",
        type: "image",
        multiple: true,
        helperText: "Upload only if you have permission to use them.",
      },
      {
        name: "groupWorkoutPhotos",
        label: "Group workout photos",
        type: "image",
        multiple: true,
        helperText: "Good for both website gallery and social media.",
      },
      {
        name: "socialSquarePhotos",
        label: "Square photos for social posts",
        type: "image",
        multiple: true,
        helperText: "Use clean square photos for posts and carousels.",
      },
      {
        name: "socialVerticalPhotos",
        label: "Vertical photos for stories or reels covers",
        type: "image",
        multiple: true,
        helperText: "Take some vertical photos for mobile and social use.",
      },
      {
        name: "transformationPhotos",
        label: "Transformation or testimonial photos",
        type: "image",
        multiple: true,
        helperText: "Upload only if the member gave permission.",
      },
      {
        name: "pricingPoster",
        label: "Pricing poster or offer poster",
        type: "image",
        helperText: "Optional. Upload any existing membership or offer creative.",
      },
      {
        name: "existingSocialCreatives",
        label: "Existing social creatives",
        type: "image",
        multiple: true,
        helperText: "Upload old creatives if you want us to review or reuse them.",
      },
      {
        name: "imagesUploadNotes",
        label: "Extra notes for images",
        type: "textarea",
        placeholder: "Anything else about photos, videos, or media files?",
      },
    ],
  },
  {
    id: "finalNotes",
    title: "Final notes, permissions, and photo checklist",
    description: "Use these options to reduce mistakes before we start building the final client-facing website.",
    fields: [
      {
        name: "canUseTrainerPhotos",
        label: "Can we use trainer photos on the website?",
        type: "radio",
        options: yesNoOptions,
      },
      {
        name: "canUseMemberPhotos",
        label: "Can we use member photos on the website?",
        type: "radio",
        options: yesNoOptions,
      },
      {
        name: "canUseTransformationPhotos",
        label: "Can we use transformation photos?",
        type: "radio",
        options: yesNoOptions,
      },
      {
        name: "canUseTestimonialsWithNames",
        label: "Can we use testimonials with names?",
        type: "radio",
        options: yesNoOptions,
      },
      {
        name: "preferredContactMethod",
        label: "Preferred contact method",
        type: "select",
        options: contactMethodOptions,
        placeholder: "Choose preferred contact method",
      },
      {
        name: "stylePreferences",
        label: "Website style preference",
        type: "checkbox-group",
        options: stylePreferenceOptions,
      },
      {
        name: "websiteAvoidList",
        label: "Anything we should avoid on the website?",
        type: "textarea",
        placeholder: "Example: avoid certain colors, avoid fake claims, avoid specific wording.",
      },
      {
        name: "competitorOrReferenceLinks",
        label: "Any website or page you like?",
        type: "textarea",
        placeholder: "Paste any reference links here.",
      },
      {
        name: "photoChecklist",
        label: "Photo checklist",
        type: "checkbox-group",
        options: photoChecklistOptions,
        trackInProgress: false,
      },
      {
        name: "beforeSubmitCheck",
        label: "Before you submit",
        type: "checkbox-group",
        options: beforeSubmitOptions,
        trackInProgress: false,
      },
      {
        name: "extraNotes",
        label: "Anything else you want us to know?",
        type: "textarea",
        placeholder: "Add any final note, doubt, or special request here.",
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

export function readMultiValue(value: string) {
  if (!value) return [] as string[];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeMultiValue(values: string[]) {
  return JSON.stringify(values);
}

export function isFieldVisible(field: FormField, formData: FormState) {
  if (!field.showWhen) return true;

  const currentValue = formData[field.showWhen.field] || "";

  if (field.showWhen.equals !== undefined) {
    return currentValue === field.showWhen.equals;
  }

  if (field.showWhen.equalsAny) {
    return field.showWhen.equalsAny.includes(currentValue);
  }

  if (field.showWhen.includes) {
    return readMultiValue(currentValue).includes(field.showWhen.includes);
  }

  return true;
}

export function isFieldAnswered(
  field: FormField,
  formData: FormState,
  uploads: UploadState
) {
  if (field.type === "image") {
    return (uploads[field.name]?.length || 0) > 0;
  }

  if (field.type === "checkbox-group") {
    return readMultiValue(formData[field.name] || "").length > 0;
  }

  return (formData[field.name] || "").trim().length > 0;
}

function getTrackedVisibleFields(formData: FormState) {
  return formSections.flatMap((section) =>
    section.fields.filter(
      (field) => field.trackInProgress !== false && isFieldVisible(field, formData)
    )
  );
}

export function getCompletion(formData: FormState, uploads: UploadState) {
  const trackedFields = getTrackedVisibleFields(formData);
  const total = trackedFields.length;

  if (total === 0) {
    return {
      answered: 0,
      total: 0,
      percent: 0,
      left: 100,
    };
  }

  const answered = trackedFields.filter((field) =>
    isFieldAnswered(field, formData, uploads)
  ).length;

  const percent = Math.round((answered / total) * 100);

  return {
    answered,
    total,
    percent,
    left: Math.max(0, 100 - percent),
  };
}

export function getSectionCompletion(
  section: FormSection,
  formData: FormState,
  uploads: UploadState
) {
  const fieldsToTrack = section.fields.filter(
    (field) => field.trackInProgress !== false && isFieldVisible(field, formData)
  );

  const total = fieldsToTrack.length;

  if (total === 0) {
    return {
      answered: 0,
      total: 0,
      percent: 0,
    };
  }

  const answered = fieldsToTrack.filter((field) =>
    isFieldAnswered(field, formData, uploads)
  ).length;

  const percent = Math.round((answered / total) * 100);

  return {
    answered,
    total,
    percent,
  };
}