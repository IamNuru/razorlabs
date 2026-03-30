import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with our team.",
};

const contactInfo = [
  { name: "Email", description: "hello@techstartup.com", icon: Mail },
  { name: "Office", description: "123 Innovation Street, San Francisco, CA", icon: MapPin },
  { name: "Phone", description: "+1 (555) 123-4567", icon: Phone },
];

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-neutral-900 sm:text-5xl">Contact Us</h1>
          <p className="mt-4 text-lg text-neutral-600">
            Have a question or want to work together? We'd love to hear from you.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-neutral-900">Send us a message</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Fill out the form and we'll get back to you soon.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-8">
            {contactInfo.map((item) => (
              <div key={item.name} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">{item.name}</h3>
                  <p className="mt-1 text-neutral-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
