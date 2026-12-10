"use client";

import * as React from "react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  AGENCY_BRAND,
  BUSINESS_TYPE_OPTIONS,
  DISTRICT_OPTIONS,
  DISTRICT_SELECT_EVENT,
  FOOTER_DISTRICT_LINKS,
  TIME_SLOT_OPTIONS,
} from "@/lib/agency-data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BookingFormState {
  fullName: string;
  email: string;
  businessName: string;
  businessType: string;
  district: string;
  preferredDay: string;
  preferredTime: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

interface DayOption {
  id: string;
  label: string;
  sublabel: string;
}

const DEFAULT_DAYS: DayOption[] = [
  { id: "day-1", label: "Fri, Dec 11", sublabel: "Morning slots" },
  { id: "day-2", label: "Mon, Dec 14", sublabel: "Open slots" },
  { id: "day-3", label: "Tue, Dec 15", sublabel: "Open slots" },
  { id: "day-4", label: "Wed, Dec 16", sublabel: "Open slots" },
];

let cachedClientDays: DayOption[] | null = null;
const emptySubscribe = () => () => {};

function getClientDayOptions(): DayOption[] {
  if (cachedClientDays) {
    return cachedClientDays;
  }
  const generated: DayOption[] = [];
  const cursor = new Date();
  const formatter = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  while (generated.length < 4) {
    cursor.setDate(cursor.getDate() + 1);
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const formatted = formatter.format(cursor);
      generated.push({
        id: `date-${generated.length}`,
        label: formatted,
        sublabel: dayOfWeek === 5 ? "Morning slots" : "Open slots",
      });
    }
  }

  cachedClientDays = generated;
  return cachedClientDays;
}

function getServerDayOptions(): DayOption[] {
  return DEFAULT_DAYS;
}

const INITIAL_FORM_STATE: BookingFormState = {
  fullName: "",
  email: "",
  businessName: "",
  businessType: "",
  district: "",
  preferredDay: "",
  preferredTime: TIME_SLOT_OPTIONS[1],
  notes: "",
};

const DISCOVERY_TAKEAWAYS = [
  {
    step: "01",
    title: "Free 15-Minute Local Social Audit",
    description:
      "Live review of your Instagram, TikTok, and Google Business Profile with immediate quick wins.",
  },
  {
    step: "02",
    title: "Custom Multi-District Content Roadmap",
    description:
      "Exact Reels hooks, monthly shoot cadence, and neighborhood creator angles for your storefront.",
  },
  {
    step: "03",
    title: "Zero Pressure, Clear Monthly Scope",
    description: "Transparent retainer pricing and timelines—no long pitch decks or hard selling.",
  },
] as const;

const AMBER_FIELD_OVERRIDE =
  "rounded-xl border border-neutral-900/25 bg-white/95 px-3.5 py-2.5 text-base text-neutral-950 placeholder:text-neutral-400 shadow-none focus:border-neutral-900 focus:shadow-none focus:ring-2 focus:ring-neutral-900/15 data-[state=open]:shadow-none data-[state=open]:border-neutral-900 sm:text-sm";

function resolveDistrictOption(raw: string | null | undefined): string | null {
  if (!raw) {
    return null;
  }
  const normalized = raw.trim().toLowerCase();
  const matched = FOOTER_DISTRICT_LINKS.find(
    (item) =>
      item.slug === normalized ||
      item.label.toLowerCase() === normalized ||
      item.optionValue.toLowerCase() === normalized
  );
  return matched ? matched.optionValue : null;
}

function getDistrictFromLocation(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  const { hash, search } = window.location;
  const queryStart = hash.indexOf("?");
  if (queryStart !== -1) {
    const hashParams = new URLSearchParams(hash.slice(queryStart + 1));
    const fromHash = resolveDistrictOption(hashParams.get("district"));
    if (fromHash) {
      return fromHash;
    }
  }
  const searchParams = new URLSearchParams(search);
  return resolveDistrictOption(searchParams.get("district"));
}

/**
 * Interactive discovery call booking section combining warm amber form panel and dark icon badges.
 */
export function BookingSection() {
  const [formData, setFormData] = React.useState<BookingFormState>(INITIAL_FORM_STATE);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submittedBooking, setSubmittedBooking] = React.useState<BookingFormState | null>(null);
  const dayOptions = React.useSyncExternalStore(
    emptySubscribe,
    getClientDayOptions,
    getServerDayOptions
  );
  const activeDay = formData.preferredDay || dayOptions[0]?.label || DEFAULT_DAYS[0].label;

  const applyDistrictPreselection = React.useCallback((districtOption: string) => {
    setSubmittedBooking(null);
    setFormData((prev) => ({ ...prev, district: districtOption }));
    setErrors((prev) => {
      if (!prev.district) {
        return prev;
      }
      const next = { ...prev };
      delete next.district;
      return next;
    });
  }, []);

  React.useEffect(() => {
    const syncFromUrl = () => {
      const district = getDistrictFromLocation();
      if (district) {
        applyDistrictPreselection(district);
      }
      if (window.location.hash.startsWith("#book-call?")) {
        document
          .getElementById("book-call")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const handleDistrictEvent = (event: Event) => {
      const customEvent = event as CustomEvent<{ slug?: string; district?: string }>;
      const resolved =
        resolveDistrictOption(customEvent.detail?.district) ??
        resolveDistrictOption(customEvent.detail?.slug);
      if (resolved) {
        applyDistrictPreselection(resolved);
      }
    };

    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    window.addEventListener(DISTRICT_SELECT_EVENT, handleDistrictEvent);
    return () => {
      window.removeEventListener("hashchange", syncFromUrl);
      window.removeEventListener(DISTRICT_SELECT_EVENT, handleDistrictEvent);
    };
  }, [applyDistrictPreselection]);

  const updateField = <K extends keyof BookingFormState>(field: K, value: BookingFormState[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your name.";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid work or business email.";
    }
    if (!formData.businessName.trim()) {
      nextErrors.businessName = "Please enter your business name.";
    }
    if (!formData.businessType) {
      nextErrors.businessType = "Select your business category.";
    }
    if (!formData.district) {
      nextErrors.district = "Select your primary district.";
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmittedBooking({
      ...formData,
      preferredDay: activeDay,
    });
  };

  const handleReset = () => {
    setSubmittedBooking(null);
    setErrors({});
    setFormData(INITIAL_FORM_STATE);
  };

  return (
    <section
      id="book-call"
      className="scroll-mt-20 border-b border-neutral-900 bg-[#FAF8F5] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Discovery Call Expectations & Direct Contact */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="space-y-3">
                <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                  Ready to Start Growing Locally?
                </h2>
                <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">
                  Pick a 15-minute slot that fits between your shifts or appointments. We&apos;ll
                  show you exactly how we turn local attention into walk-ins and bookings.
                </p>
              </div>
            </Reveal>

            {/* Unboxed Connected Vertical Stepper Timeline */}
            <ol className="relative space-y-6 pl-12 before:absolute before:bottom-2 before:left-3.5 before:top-2 before:w-px before:bg-neutral-900/15">
              {DISCOVERY_TAKEAWAYS.map((item, idx) => (
                <li key={item.step} className="relative">
                  <Reveal delay={0.07 * (idx + 1)}>
                    <span
                      aria-hidden="true"
                      className="absolute -left-12 top-0.5 flex h-7 w-7 items-center justify-center rounded-lg border border-neutral-900 bg-[#FAF8F5] text-[11px] font-bold text-neutral-950 tabular-nums shadow-[2px_2px_0px_#141413]"
                    >
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold tracking-tight text-neutral-950">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>

            {/* Direct Contact & Trust Strip */}
            <Reveal delay={0.26}>
              <div className="space-y-4 pt-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-neutral-700">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>No long-term lock-in &bull; Local on-site crew included</span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#141413] text-white">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-neutral-800">
                      {AGENCY_BRAND.phone}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#141413] text-white">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-neutral-800">
                      {AGENCY_BRAND.districtsSummary}
                    </span>
                  </div>

                  <a
                    href={`mailto:${AGENCY_BRAND.email}`}
                    className="group flex items-center gap-3 sm:col-span-2"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#141413] text-white transition-transform duration-200 group-hover:scale-105">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-neutral-800 underline-offset-4 group-hover:underline">
                      {AGENCY_BRAND.email}
                    </span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Golden-Amber Booking Form Card */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-neutral-900 bg-[#F3B94C] p-5 shadow-[6px_6px_0px_#141413] sm:p-8">
                {submittedBooking ? (
                  <div
                    className="space-y-6 rounded-2xl border border-neutral-900/15 bg-white/95 p-6 text-center sm:text-left"
                    role="status"
                  >
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-neutral-900 bg-[#D7ECE7]">
                      <CheckCircle2 className="h-7 w-7 text-neutral-900" aria-hidden="true" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-extrabold text-neutral-950">
                        Discovery Call Requested!
                      </h3>
                      <p className="text-sm leading-relaxed text-neutral-600">
                        Thanks,{" "}
                        <strong className="text-neutral-950">{submittedBooking.fullName}</strong>.
                        We&apos;ve reserved your preliminary slot for{" "}
                        <strong className="text-neutral-950">
                          {submittedBooking.businessName}
                        </strong>{" "}
                        and sent calendar details + a brief pre-call social audit note to{" "}
                        <strong className="text-neutral-950">{submittedBooking.email}</strong>.
                      </p>
                    </div>

                    <div className="grid gap-3 rounded-2xl border border-neutral-200 bg-[#FAF8F5] p-4 text-left sm:grid-cols-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                          Date &amp; Time
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-neutral-950">
                          {submittedBooking.preferredDay} at {submittedBooking.preferredTime}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                          District
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-neutral-950">
                          {submittedBooking.district}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                          Category
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-neutral-950">
                          {submittedBooking.businessType}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Button type="button" variant="outline" onClick={handleReset}>
                        Schedule Another Time
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-4 border-b border-neutral-900/15 pb-5">
                      <div>
                        <h3 className="font-display text-xl font-bold text-neutral-950 sm:text-2xl">
                          Book Your 15-Min Discovery Call
                        </h3>
                        <p className="mt-0.5 text-xs text-neutral-900/80 sm:text-sm">
                          Instant confirmation &bull; Includes complimentary local profile audit
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-900/20 bg-white/85 px-3 py-1 text-xs font-semibold text-neutral-900">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        15 mins
                      </span>
                    </div>

                    {/* CHOOSE PREFERRED DAY Selector */}
                    <div className="mt-5">
                      <div className="flex items-center justify-between">
                        <Label className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-neutral-900">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          Choose Preferred Day
                        </Label>
                        <span className="text-xs font-medium text-neutral-900/75">Local Time</span>
                      </div>

                      <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {dayOptions.map((day) => {
                          const selected = activeDay === day.label;
                          return (
                            <button
                              key={day.id}
                              type="button"
                              onClick={() => updateField("preferredDay", day.label)}
                              aria-pressed={selected}
                              className={cn(
                                "min-h-[44px] rounded-xl border px-3 py-2.5 text-left transition-all active:translate-y-[1px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900",
                                selected
                                  ? "border-neutral-900 bg-[#141413] text-white shadow-[2px_2px_0px_rgba(255,255,255,0.45)]"
                                  : "border-neutral-900/25 bg-white/85 text-neutral-950 hover:bg-white"
                              )}
                            >
                              <span className="block font-display text-xs font-bold">
                                {day.label}
                              </span>
                              <span
                                className={cn(
                                  "block text-[11px]",
                                  selected ? "text-white/75" : "text-neutral-600"
                                )}
                              >
                                {day.sublabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Time Slot Pills */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {TIME_SLOT_OPTIONS.map((slot) => {
                          const selected = formData.preferredTime === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => updateField("preferredTime", slot)}
                              aria-pressed={selected}
                              className={cn(
                                "min-h-[44px] rounded-full border px-4 py-2 text-xs font-semibold transition-all active:translate-y-[1px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 sm:min-h-[40px] sm:px-3.5 sm:py-1.5",
                                selected
                                  ? "border-neutral-900 bg-[#141413] text-white"
                                  : "border-neutral-900/25 bg-white/85 text-neutral-900 hover:bg-white"
                              )}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Row 1: Name & Email */}
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="booking-name"
                          className="text-[11px] font-bold uppercase tracking-wider text-neutral-900"
                        >
                          Your Name
                        </Label>
                        <Input
                          id="booking-name"
                          name="fullName"
                          placeholder="Elena Morales"
                          value={formData.fullName}
                          onChange={(e) => updateField("fullName", e.target.value)}
                          aria-invalid={Boolean(errors.fullName)}
                          className={AMBER_FIELD_OVERRIDE}
                        />
                        {errors.fullName ? (
                          <p
                            role="alert"
                            className="w-fit rounded-md bg-red-50/90 px-2 py-0.5 text-xs font-semibold text-red-900"
                          >
                            {errors.fullName}
                          </p>
                        ) : null}
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="booking-email"
                          className="text-[11px] font-bold uppercase tracking-wider text-neutral-900"
                        >
                          Business Email
                        </Label>
                        <Input
                          id="booking-email"
                          name="email"
                          type="email"
                          placeholder="elena@alderbean.com"
                          value={formData.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          className={AMBER_FIELD_OVERRIDE}
                        />
                        {errors.email ? (
                          <p
                            role="alert"
                            className="w-fit rounded-md bg-red-50/90 px-2 py-0.5 text-xs font-semibold text-red-900"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* Row 2: Business Name & Primary District */}
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="booking-business"
                          className="text-[11px] font-bold uppercase tracking-wider text-neutral-900"
                        >
                          Business Name
                        </Label>
                        <Input
                          id="booking-business"
                          name="businessName"
                          placeholder="Alder & Bean Roasters"
                          value={formData.businessName}
                          onChange={(e) => updateField("businessName", e.target.value)}
                          aria-invalid={Boolean(errors.businessName)}
                          className={AMBER_FIELD_OVERRIDE}
                        />
                        {errors.businessName ? (
                          <p
                            role="alert"
                            className="w-fit rounded-md bg-red-50/90 px-2 py-0.5 text-xs font-semibold text-red-900"
                          >
                            {errors.businessName}
                          </p>
                        ) : null}
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="booking-district"
                          className="text-[11px] font-bold uppercase tracking-wider text-neutral-900"
                        >
                          Primary District
                        </Label>
                        <Select
                          value={formData.district}
                          onValueChange={(value) => updateField("district", value)}
                        >
                          <SelectTrigger
                            id="booking-district"
                            aria-invalid={Boolean(errors.district)}
                            className={cn("h-11", AMBER_FIELD_OVERRIDE)}
                          >
                            <SelectValue placeholder="Select district" />
                          </SelectTrigger>
                          <SelectContent>
                            {DISTRICT_OPTIONS.map((district) => (
                              <SelectItem key={district} value={district}>
                                {district}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.district ? (
                          <p
                            role="alert"
                            className="w-fit rounded-md bg-red-50/90 px-2 py-0.5 text-xs font-semibold text-red-900"
                          >
                            {errors.district}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* Row 3: Business Category */}
                    <div className="mt-4 space-y-1.5">
                      <Label
                        htmlFor="booking-category"
                        className="text-[11px] font-bold uppercase tracking-wider text-neutral-900"
                      >
                        Business Category
                      </Label>
                      <Select
                        value={formData.businessType}
                        onValueChange={(value) => updateField("businessType", value)}
                      >
                        <SelectTrigger
                          id="booking-category"
                          aria-invalid={Boolean(errors.businessType)}
                          className={cn("h-11", AMBER_FIELD_OVERRIDE)}
                        >
                          <SelectValue placeholder="Select business category" />
                        </SelectTrigger>
                        <SelectContent>
                          {BUSINESS_TYPE_OPTIONS.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.businessType ? (
                        <p
                          role="alert"
                          className="w-fit rounded-md bg-red-50/90 px-2 py-0.5 text-xs font-semibold text-red-900"
                        >
                          {errors.businessType}
                        </p>
                      ) : null}
                    </div>

                    {/* Row 4: Notes */}
                    <div className="mt-4 space-y-1.5">
                      <Label
                        htmlFor="booking-notes"
                        className="text-[11px] font-bold uppercase tracking-wider text-neutral-900"
                      >
                        Instagram / Website or Biggest Goal (Optional)
                      </Label>
                      <Textarea
                        id="booking-notes"
                        name="notes"
                        placeholder="@yourbusiness — e.g. Looking for more weekday bookings and consistent Reels without filming ourselves."
                        value={formData.notes}
                        onChange={(e) => updateField("notes", e.target.value)}
                        className={cn("min-h-[128px] sm:min-h-[104px]", AMBER_FIELD_OVERRIDE)}
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="mt-6">
                      <MagneticButton className="w-full sm:w-auto">
                        <button
                          type="submit"
                          className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-neutral-900 bg-[#141413] px-7 py-3.5 text-sm font-bold text-white shadow-[3px_3px_0px_#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-800 active:translate-x-[1px] active:translate-y-[1px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 sm:w-auto"
                        >
                          <span>Confirm 15-Min Discovery Call</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </MagneticButton>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
