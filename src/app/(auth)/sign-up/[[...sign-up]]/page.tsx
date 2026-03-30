import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center">
      <h1 className="mb-4 text-2xl font-bold text-neutral-900">Create an account</h1>
      <p className="mb-8 text-sm text-neutral-600">Sign up to get started</p>
      <SignUp />
    </div>
  );
}
