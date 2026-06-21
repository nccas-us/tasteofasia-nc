import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/site/section";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  description: "Sign in to the Taste of Asia NC admin dashboard.",
};

export default function LoginPage() {
  return (
    <Section>
      <SectionHeading>Admin Login</SectionHeading>
      <p className="mx-auto mt-4 max-w-md text-center text-muted-foreground">
        Sign in with your email to access the admin dashboard.
      </p>
      <div className="mt-10">
        <LoginForm />
      </div>
    </Section>
  );
}
