"use client";

import AppleLogo from "@/app/Components/AppleLogo";
import AppLink from "@/app/Components/AppLink";
import Button from "@/app/Components/Button";
import GoogleLogo from "@/app/Components/GoogleLogo";
import SelectComponent from "@/app/Components/SelectComponent";
import TextInput from "@/app/Components/TextInput";
import useForm from "@/app/hooks/useForm";

import { nigeriaStates } from "@/app/lib/NigerianStates";
import { signup } from "@/app/services/authService";
import { ISignupPayload } from "@/app/types/payload";
import {
  AtSign,
  Eye,
  EyeOff,
  LockKeyhole,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const SignUpClient = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { formInputs, handleChange, handleSubmit, isLoading } = useForm<
    ISignupPayload,
    unknown
  >(
    {
      email: "",
      last_name: "",
      location: "",
      first_name: "",
      password: "",
      phone_number: "",
      password_confirm: "",
    },
    signup,
    {
      phone_number: (value) => {
        value = value.replace(/(?!^\+)[^\d]/g, "");

        return value.substring(0, 15);
      },
    },
  );
  return (
    <form
      onSubmit={(e) => {
        handleSubmit(e, (data) => {
          if (typeof data === "object") {
            toast.success((data as { message: string })?.message);
            router.push("/auth/login");
          }
        });
      }}
    >
      <div className="mt-5 w-full">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-2 *:flex-1">
            <TextInput
              label="First Name"
              id="first_name"
              icon={<User size={16} />}
              graySurface
              required
              value={formInputs.first_name}
              placeholder="John"
              onChange={handleChange}
            />
            <TextInput
              label="Last Name"
              id="last_name"
              icon={<User size={16} />}
              graySurface
              required
              value={formInputs.last_name}
              placeholder="Doe"
              onChange={handleChange}
            />
          </div>
          <TextInput
            label="Email Address"
            id="email"
            icon={<AtSign size={16} />}
            graySurface
            required
            value={formInputs.email}
            placeholder="example@mail.com"
            onChange={handleChange}
          />
          <TextInput
            label="Phone Number"
            id="phone_number"
            icon={<Phone size={16} />}
            graySurface
            required
            value={formInputs.phone_number}
            placeholder="+234 800 000 0000"
            onChange={handleChange}
          />

          <SelectComponent
            label="Location (State)"
            id="location"
            required
            icon={<MapPin size={16} />}
            graySurface
            value={formInputs.location}
            placeholder="Select location"
            onChange={handleChange}
            items={nigeriaStates.map(({ state }) => state)}
          />

          <TextInput
            label="Password"
            id="password"
            icon={<LockKeyhole size={16} />}
            graySurface
            required
            value={formInputs.password}
            type={showPassword ? "text" : "password"}
            placeholder="Create a Password"
            onChange={handleChange}
            options={{
              hasElement: true,
              element: showPassword ? <Eye size={18} /> : <EyeOff size={18} />,
              elementFunction: () => {
                setShowPassword(!showPassword);
              },
            }}
          />

          <TextInput
            label="Confirm Password"
            id="password_confirm"
            icon={<LockKeyhole size={16} />}
            value={formInputs.password_confirm}
            required
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            graySurface
            onChange={handleChange}
            options={{
              hasElement: true,
              element: showConfirmPassword ? (
                <Eye size={18} />
              ) : (
                <EyeOff size={18} />
              ),
              elementFunction: () => {
                setShowConfirmPassword(!showConfirmPassword);
              },
            }}
          />

          <Button isSubmit disabled={isLoading} className="mt-4">
            Sign Up
          </Button>
          <div className="text-sm mt-2 lg:text-center">
            <p>
              By clicking on the sign up button you agree to{" "}
              <AppLink href="/">Nairabnb&apos;s</AppLink>,{" "}
              <AppLink href="/terms">Terms of Service</AppLink> and{" "}
              <AppLink href="/privacy">Privacy Policy</AppLink>
            </p>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 border-t border-border-text"></div>
            <span className="text-text-light text-sm font-medium">Or</span>
            <div className="flex-1 border-t border-border-text"></div>
          </div>

          <div className="space-y-3">
            <Button variant={"ghost"} isFullWidth className="gap-2">
              <GoogleLogo />
              Continue with Google
            </Button>
            <Button variant={"ghost"} isFullWidth className="gap-2">
              <AppleLogo />
              Continue with Apple
            </Button>
          </div>

          <div className="text-center mt-6">
            <p className="text-sm text-text-light">
              Already Have an Account?{" "}
              <AppLink href="/auth/login" className="font-semibold">
                Login
              </AppLink>
            </p>
          </div>
        </div>
      </div>
    </form>
  );
};

export default SignUpClient;
