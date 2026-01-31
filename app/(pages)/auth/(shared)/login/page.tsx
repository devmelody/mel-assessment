import { Check } from "lucide-react";
import Logo from "@/app/Components/Logo";
import BackButton from "@/app/Components/BackButton";
import { Metadata } from "next";
import LoginClient from "./components/LoginClient";

const values = [
  "Verified properties across Nigeria",
  "Secure escrow payment protection",
  "Local payment with Naira",
  "Instant booking confirmation",
];

export const metadata: Metadata = {
  title: "Sign in to your account",
};

const Page = () => {
  return (
    <section className="h-screen flex items-start bg-surface-light *:flex-1 overflow-y-auto">
      <div className="hidden lg:flex h-full sticky top-0 flex-col justify-center items-center">
        <div className="max-w-md">
          <h1 className="text-6xl font-semibold mb-4">
            Welcome back to Nairabnb
          </h1>
          <p className="text-lg mb-8">
            Continue your journey to discover amazing places across Nigeria.
            Your next adventure awaits!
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
                Welcome Back
              </p>
              <p className="mt-1 max-w-80 mx-auto lg:mx-0">
                Login In to Continue Your Journey
              </p>
            </div>
          </div>

          <LoginClient />
        </div>
      </div>
    </section>
  );
};

export default Page;
