"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactFormSchema, type ContactFormInput } from "@/lib/validations";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormInput) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500)); // Simulate API
    console.log("Form submitted:", data);
    setSubmitted(true);
    setLoading(false);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-600">
          <CheckCircle className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-semibold text-neutral-900">Message Sent!</h3>
        <p className="mt-2 text-neutral-600">Thank you. We'll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input label="Name" placeholder="Your name" error={errors.name?.message} {...register("name")} />
      <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
      <Input label="Subject" placeholder="How can we help?" error={errors.subject?.message} {...register("subject")} />
      <Textarea label="Message" placeholder="Tell us more..." error={errors.message?.message} className="min-h-[150px]" {...register("message")} />
      <Button type="submit" className="w-full" isLoading={loading}>
        {!loading && <Send className="mr-2 h-4 w-4" />}
        Send Message
      </Button>
    </form>
  );
}
