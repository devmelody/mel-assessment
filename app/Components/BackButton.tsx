"use client";

import { Undo2 } from "lucide-react";
import Button from "./Button";
import { useRouter } from "next/navigation";

const BackButton = ({
  className = "",
  clickHandler,
}: {
  className?: string;
  clickHandler?: () => void;
}) => {
  const router = useRouter();

  return (
    <Button
      variant={"ghost"}
      size={"sm"}
      onClick={() => {
        if (clickHandler) {
          clickHandler();
        } else {
          router.back();
        }
      }}
      className={`gap-2 ${className}`}
    >
      <span>
        <Undo2 size={16} />
      </span>
      <span>Back</span>
    </Button>
  );
};

export default BackButton;
