import Link from "next/link";
import { ArrowRight, Zap, Shield, Rocket, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { name: "Lightning Fast", description: "Built on Next.js 16 with Turbopack for blazing performance.", icon: Zap },
  { name: "Secure by Default", description: "Enterprise-grade security with Clerk and row-level security.", icon: Shield },
  { name: "Scale Effortlessly", description: "From prototype to production, our architecture grows with you.", icon: Rocket },
  { name: "Developer First", description: "Clean code, TypeScript throughout, excellent DX.", icon: Code2 },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-sm font-medium text-brand-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
              </span>
              Now in public beta
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-6xl lg:text-7xl">
              Building the{" "}
              <span className="gradient-text">future</span>
              <br />
              of technology
            </h1>

            <p className="mt-6 text-lg text-neutral-600 sm:text-xl">
              We're a team of passionate engineers creating innovative solutions
              that push the boundaries of what's possible.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/blog">
                <Button size="lg">
                  Read Our Blog
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg">Learn More</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">Why Choose Us</h2>
            <p className="mt-4 text-lg text-neutral-600">
              Cutting-edge technology with thoughtful design.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="group rounded-2xl border border-neutral-200 bg-white p-8 transition-all hover:border-brand-200 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900">{feature.name}</h3>
                <p className="mt-2 text-neutral-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-8 py-16 text-center shadow-xl sm:px-16 sm:py-24">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to get started?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-brand-100">
              Join us on our journey to build something amazing.
            </p>
            <div className="mt-8">
              <Link href="/contact">
                <Button size="lg" variant="secondary">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
