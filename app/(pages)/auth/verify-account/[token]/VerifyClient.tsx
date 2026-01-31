"use client";
import Container from "@/app/Components/Container";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { verifyEmail } from "@/app/services/authService";
import { useEffect } from "react";
import { toast } from "sonner";

const VerifyClient = ({ token }: { token: string }) => {
  const router = useRouter();

  const { isLoading, isError, isSuccess } = useQuery({
    queryKey: ["verify-client", token],
    queryFn: () => verifyEmail({ token }),
    enabled: Boolean(token),
    retry: false,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (isSuccess) {
      toast.success("Account verified successfully");
      router.replace("/auth/login");
    }
  }, [isSuccess, router]);
  return (
    <Container className="h-full flex items-center justify-center">
      {isLoading && <p>Verifying Account...</p>}
      {isError && <p className="text-red-500">Verification failed!</p>}
    </Container>
  );
};

export default VerifyClient;
