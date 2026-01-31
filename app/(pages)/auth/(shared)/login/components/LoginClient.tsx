"use client";

import AppleLogo from "@/app/Components/AppleLogo";
import AppLink from "@/app/Components/AppLink";
import Button from "@/app/Components/Button";
import GoogleLogo from "@/app/Components/GoogleLogo";

import TextInput from "@/app/Components/TextInput";
import useForm from "@/app/hooks/useForm";

import { login } from "@/app/services/authService";
import { useAuthStore } from "@/app/store/authStore";
import { ISignInPayload } from "@/app/types/payload";
import { IUser } from "@/app/types/user";
import { AtSign, Eye, EyeOff, LockKeyhole } from "lucide-react";
// import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const LoginClient = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { setToken, setIsLoggedIn, setUserData } = useAuthStore();
  const { formInputs, handleChange, handleSubmit, isLoading } = useForm<
    ISignInPayload,
    unknown
  >(
    {
      email_or_phone: "",

      password: "",
    },
    login,
  );
  // const router = useRouter();
  return (
    <form
      onSubmit={(e) => {
        handleSubmit(e, (data) => {
          if (typeof data === "object") {
            const typedData = data as {
              access: string;
              user: IUser;
            };
            toast.success("Login successful");
            setToken(typedData?.access);
            setUserData(typedData?.user);
            setIsLoggedIn(true);
            // console.log(!typedData.user.is_guest);
            // if (!typedData.user.is_guest) {
            //   router.replace("/dashboard");
            // } else {
            //   router.replace("/");
            // }
          }
        });
      }}
    >
      <div className="mt-5 w-full">
        <div className="flex flex-col gap-4">
          <TextInput
            label="Email Address"
            id="email_or_phone"
            icon={<AtSign size={16} />}
            graySurface
            required
            value={formInputs.email_or_phone}
            placeholder="example@mail.com"
            onChange={handleChange}
          />

          <TextInput
            label="Password"
            id="password"
            icon={<LockKeyhole size={16} />}
            graySurface
            required
            value={formInputs.password}
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            onChange={handleChange}
            options={{
              hasElement: true,
              element: showPassword ? <Eye size={18} /> : <EyeOff size={18} />,
              elementFunction: () => {
                setShowPassword(!showPassword);
              },
            }}
          />
          <div className="flex justify-end">
            <AppLink href="/auth/forgot-password">Forgot Password?</AppLink>
          </div>

          <Button isSubmit disabled={isLoading}>
            Login
          </Button>
          <div className="text-sm mt-2 lg:text-center">
            <p>
              By clicking on the Login button you agree to{" "}
              <AppLink href="/">Nairabnb&apos;s</AppLink>,{" "}
              <AppLink href="/terms">Terms of Service</AppLink> and{" "}
              <AppLink href="/privacy">Privacy Policy</AppLink>
            </p>
          </div>

          <div className="flex items-center gap-4 my-6">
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
              Don&apos;t Have an Account?{" "}
              <AppLink href="/auth/sign-up" className="font-semibold">
                Sign Up
              </AppLink>
            </p>
          </div>
        </div>
      </div>
    </form>
  );
};

export default LoginClient;
