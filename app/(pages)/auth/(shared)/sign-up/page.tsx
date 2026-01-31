import SignUpClient from "./components/SignUpClient";
import { Check } from "lucide-react";
import Logo from "@/app/Components/Logo";
import BackButton from "@/app/Components/BackButton";
import { Metadata } from "next";

const values = [
  "Instant booking confirmation",
  "Secure payments with escrow",
  "Flexible cancellation options",
  "24/7 customer support",
];

export const metadata: Metadata = {
  title: "Create your account",
};

const Page = () => {
  return (
    <section className="h-screen flex items-start bg-surface-light *:flex-1 overflow-y-auto">
      <div className="hidden lg:flex h-full sticky top-0 flex-col justify-center items-center">
        <div className="max-w-md">
          <h1 className="text-6xl font-semibold mb-4">
            Start your journey today
          </h1>
          <p className="text-lg mb-8">
            Join thousands of travelers discovering amazing places across
            Nigeria. Your adventure starts here!
          </p>

          <ul className="space-y-4">
            {values.map((el, idx) => {
              return (
                <li key={idx} className="flex items-center gap-3">
                  <div className="p-1 text-primary bg-primary/10 rounded-full">
                    <Check size={16} />
                  </div>
                  {el}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="w-full flex flex-col items-center justify-center px-6 py-8 lg:p-8   bg-white lg:bg-transparent">
        <div className="w-full lg:bg-white lg:rounded-4xl lg:shadow-2xl lg:p-12 lg:max-w-[80%]">
          <div className="w-full">
            <div className="flex justify-between items-center">
              <BackButton />

              <Logo />
            </div>
            <div className="text-center lg:text-left mt-4">
              <p className="text-xl font-semibold lg:text-3xl lg:font-bold mt-4">
                Create Your Account
              </p>
              <p className="mt-1 max-w-80 mx-auto lg:mx-0">
                Join Thousands of Travelers in Nigeria
              </p>
            </div>
          </div>

          <SignUpClient />
        </div>
      </div>
    </section>
  );
};

export default Page;
