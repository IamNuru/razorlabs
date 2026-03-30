import { Users, Target, Heart, Lightbulb } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about our team and mission.",
};

const values = [
  { name: "Innovation", description: "We constantly push boundaries and explore new possibilities.", icon: Lightbulb },
  { name: "Collaboration", description: "Great things happen when talented people work together.", icon: Users },
  { name: "Purpose", description: "Every line of code is driven by meaningful impact.", icon: Target },
  { name: "Passion", description: "We love what we do, and it shows in everything we create.", icon: Heart },
];

const team = [
  { name: "Alex Chen", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face" },
  { name: "Sarah Williams", role: "CTO", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face" },
  { name: "Marcus Johnson", role: "Head of Product", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face" },
  { name: "Emily Park", role: "Lead Designer", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face" },
];

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24">
      <section className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold text-neutral-900 sm:text-5xl">About Us</h1>
          <p className="mt-6 text-lg text-neutral-600">
            We're a team of passionate technologists on a mission to build software that makes a difference.
          </p>
        </div>
      </section>

      <section className="mt-24 bg-brand-50 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold text-neutral-900">Our Mission</h2>
          <p className="mt-6 text-lg text-neutral-600">
            To empower businesses and individuals with innovative technology solutions that are accessible, scalable, and impactful.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4">
        <h2 className="text-center text-3xl font-bold text-neutral-900">Our Values</h2>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2">
          {values.map((value) => (
            <div key={value.name} className="rounded-2xl border border-neutral-200 bg-white p-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                <value.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900">{value.name}</h3>
              <p className="mt-2 text-neutral-600">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4">
        <h2 className="text-center text-3xl font-bold text-neutral-900">Meet the Team</h2>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <div className="mx-auto mb-4 h-40 w-40 overflow-hidden rounded-2xl">
                <img src={member.image} alt={member.name} className="h-full w-full object-cover" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900">{member.name}</h3>
              <p className="text-sm text-brand-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
