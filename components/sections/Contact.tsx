"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";
import ScrollReveal from "@/components/layout/ScrollReveal";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";

export default function Contact() {
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatus({
          type: "error",
          message: json.error ?? "Unable to send message right now.",
        });
        return;
      }

      setStatus({
        type: "success",
        message: "Thanks for reaching out! I'll get back to you soon.",
      });
      reset();
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error. Please try again or reach out via social links.",
      });
    }
  };

  const inputClass =
    "w-full bg-[#f1f3f5] px-4 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#61c728]/50 transition-all";

  return (
    <section id="contact" className="bg-white overflow-x-hidden">
      <ScrollReveal
        direction="up"
        className="bg-[#f8f9fa] border-t border-slate-100 py-14 text-center px-5"
      >
        <h2 className="text-2xl font-light text-slate-800 sm:text-3xl">
          Wanna <span className="font-bold text-slate-900">Start Work</span>{" "}
          With Me?
        </h2>
      </ScrollReveal>

      <div className="mx-auto max-w-6xl px-5 py-20 md:px-10">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12">
          <ScrollReveal direction="left" className="md:col-span-7">
            <h3 className="mb-8 text-2xl font-light text-slate-800">
              Get In Touch
            </h3>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-5"
              noValidate
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-[11px] font-semibold tracking-wider uppercase text-slate-500"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  className={inputClass}
                  {...register("name")}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[11px] font-semibold tracking-wider uppercase text-slate-500"
                >
                  Your Email
                </label>
                <input
                  id="email"
                  type="email"
                  className={inputClass}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-[11px] font-semibold tracking-wider uppercase text-slate-500"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  className={inputClass}
                  {...register("subject")}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-[11px] font-semibold tracking-wider uppercase text-slate-500"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className={`${inputClass} resize-y`}
                  {...register("message")}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {status.type !== "idle" && (
                <div
                  className={`flex items-center gap-2 rounded-sm px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}
                >
                  {status.type === "success" ? (
                    <FiCheckCircle className="h-4 w-4 shrink-0" />
                  ) : (
                    <FiAlertCircle className="h-4 w-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center rounded-full bg-[#2f8f1c] px-8 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-[#267616] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            delay={0.08}
            className="md:col-span-5"
          >
            <h3 className="mb-8 text-2xl font-light text-slate-800">
              My Contact Details
            </h3>

            <div className="flex flex-col gap-6">
              <div>
                <p className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                  GitHub
                </p>
                <a
                  href="https://github.com/somidotun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-slate-600 hover:text-[#2f8f1c] transition-colors"
                >
                  github.com/somidotun
                </a>
              </div>

              <div>
                <p className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                  LinkedIn
                </p>
                <a
                  href="https://www.linkedin.com/in/ayo-oluwole-oluwasomidotun-51a94522a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-slate-600 hover:text-[#2f8f1c] transition-colors"
                >
                  Oluwasomidotun John Ayo-oluwole
                </a>
              </div>

              <div>
                <p className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                  WhatsApp
                </p>
                <a
                  href="https://wa.me/qr/PAH5XQKI5CDSN1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-slate-600 hover:text-[#2f8f1c] transition-colors"
                >
                  Chat directly on WhatsApp
                </a>
              </div>

              <div>
                <p className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                  Availability
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Remote &bull; Frontend &amp; Fullstack Roles
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
