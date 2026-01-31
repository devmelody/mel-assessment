"use client";
import { useRouter } from "next/navigation";
import { cn } from "../lib/helpers";
import Button from "./Button";

const HostOnboardingButton = ({
  children,
  secondary = false,
}: {
  children: React.ReactNode;
  secondary?: boolean;
}) => {
  const router = useRouter();
  return (
    <Button
      className={cn(
        secondary
          ? "bg-white text-primary hover:text-white"
          : "self-start mt-4",
      )}
      onClick={() => router.push("/become-a-host")}
    >
      {children}
    </Button>
  );
};

export default HostOnboardingButton;
