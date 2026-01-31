"use client";
import { useAuthStore } from "@/app/store/authStore";
import { Plus } from "lucide-react";
import Link from "next/link";

const TopAction = () => {
  const { userData } = useAuthStore();
  return (
    <div className="min-h-52 bg-[linear-gradient(90deg,#FF385C_0%,#9810FA_100%)] text-white p-8 rounded-4xl [corner-shape:squircle] *:text-inherit flex flex-col justify-center gap-2">
      <h3 className="text-xl tracking-tight">
        Welcome back, {userData?.first_name}! 👋
      </h3>
      <p>Yo&apos;ve earned ₦245,000 this month. Keep up the great work!</p>
      <div className="flex flex-col md:flex-row gap-4 text-sm mt-2">
        <Link
          href={"/dashboard/listings"}
          className="flex gap-2 items-center p-3 px-6 bg-white text-primary rounded-full  cursor-pointer"
        >
          <Plus size={20} />
          Add New Listing
        </Link>
        <Link
          href={"/dashboard/calendar"}
          className="p-3 px-6 bg-white/10 border rounded-full border-white/30 cursor-pointer"
        >
          Calendar
        </Link>
      </div>
    </div>
  );
};

export default TopAction;
