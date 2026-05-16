"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";
import {
  CountrySelect,
  DEFAULT_COUNTRY,
} from "@/components/ui/country-select";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import type { Country } from "@/lib/countries";
import { EXPERIENCE_OPTIONS, ROLE_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type FormData = {
  fullName: string;
  whatsapp: string;
  email: string;
  role: string;
  experience: string;
};

type FormErrors = Partial<Record<keyof FormData | "country", string>>;

export function RegistrationForm() {
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [form, setForm] = useState<FormData>({
    fullName: "",
    whatsapp: "",
    email: "",
    role: "",
    experience: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};

    if (form.fullName.trim().length < 2) {
      next.fullName = "Name must be at least 2 characters";
    }

    const digits = form.whatsapp.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      next.whatsapp = "Enter a valid 7–15 digit number";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address";
    }

    if (!form.role) next.role = "Please select your profile";
    if (!form.experience) next.experience = "Please select experience";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const update = (key: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <section
      id="register"
      data-universe="4"
      className="universe-section relative flex min-h-[100dvh] flex-col justify-center py-32"
    >
      <div className="relative mx-auto max-w-xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-indigo-400/60">
            Universe 05 · AI Chamber
          </p>
          <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
            Reserve Your Free Seat
          </h2>
          <p className="mt-4 text-sm text-white/50">
            Zoom link sent on WhatsApp instantly after registration.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="terminal-panel relative overflow-hidden p-8 md:p-10"
        >
          <div className="terminal-header mb-8 flex items-center gap-2 border-b border-white/10 pb-4">
            <span className="h-2 w-2 rounded-full bg-red-400/80" />
            <span className="h-2 w-2 rounded-full bg-yellow-400/80" />
            <span className="h-2 w-2 rounded-full bg-green-400/80" />
            <span className="ml-3 font-mono text-[10px] uppercase tracking-widest text-white/30">
              neuralvarsity_register.exe
            </span>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-12 text-center"
              >
                <CheckCircle2 className="mb-4 h-16 w-16 text-green-400" />
                <h3 className="font-display text-2xl font-bold text-white">
                  You&apos;re Registered!
                </h3>
                <p className="mt-2 text-white/50">
                  Check WhatsApp for your Zoom link shortly.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="relative space-y-5"
              >
                <FloatingInput
                  id="fullName"
                  label="Full Name"
                  value={form.fullName}
                  onChange={(v) => update("fullName", v)}
                  error={errors.fullName}
                  placeholder="Enter your full name"
                />

                <div className="grid gap-5 sm:grid-cols-[140px_1fr]">
                  <CountrySelect
                    value={country}
                    onChange={setCountry}
                    error={errors.country}
                  />
                  <FloatingInput
                    id="whatsapp"
                    label="WhatsApp Number"
                    value={form.whatsapp}
                    onChange={(v) => update("whatsapp", v)}
                    error={errors.whatsapp}
                    placeholder="98765 43210"
                    helperText="We'll send your Zoom link here"
                    type="tel"
                  />
                </div>

                <FloatingInput
                  id="email"
                  label="Email Address"
                  value={form.email}
                  onChange={(v) => update("email", v)}
                  error={errors.email}
                  placeholder="you@email.com"
                  type="email"
                />

                <div className="space-y-2">
                  <Label>I Am A...</Label>
                  <Select
                    value={form.role}
                    onValueChange={(v) => update("role", v)}
                  >
                    <SelectTrigger
                      className={cn(errors.role && "border-red-500/50")}
                    >
                      <SelectValue placeholder="Select your profile" />
                    </SelectTrigger>
                    <SelectContent>
                      {ROLE_OPTIONS.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.role && (
                    <p className="text-xs text-red-400">{errors.role}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Years of Experience</Label>
                  <Select
                    value={form.experience}
                    onValueChange={(v) => update("experience", v)}
                  >
                    <SelectTrigger
                      className={cn(errors.experience && "border-red-500/50")}
                    >
                      <SelectValue placeholder="Select experience" />
                    </SelectTrigger>
                    <SelectContent>
                      {EXPERIENCE_OPTIONS.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.experience && (
                    <p className="text-xs text-red-400">{errors.experience}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="glow"
                  size="lg"
                  disabled={loading}
                  className="mt-4 w-full"
                >
                  {loading ? "Reserving..." : "Reserve My Seat"}
                  <ArrowRight className="h-4 w-4" />
                </Button>

                <p className="text-center text-xs text-white/40">
                  ✓ Free · No card required · Zoom link delivered on WhatsApp
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
