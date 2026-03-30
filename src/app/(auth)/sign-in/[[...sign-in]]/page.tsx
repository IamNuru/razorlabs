import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex flex-col items-center">
      <h1 className="mb-4 text-2xl font-bold text-neutral-900">Welcome back</h1>
      <p className="mb-8 text-sm text-neutral-600">Sign in to access the dashboard</p>
      <SignIn />
    </div>
  );
}
