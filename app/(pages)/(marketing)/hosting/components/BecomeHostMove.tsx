import HostOnboardingButton from "@/app/Components/HostOnboardingButton";

const BecomeHostMove = () => {
  return (
    <div className="py-14">
      <div className="bg-[linear-gradient(90deg,#FF385C_0%,#9810FA_100%)] flex flex-col items-center justify-center p-14 rounded-2xl text-center gap-4">
        <h2 className="text-white">Ready to become a host?</h2>
        <p className="text-white">
          Join thousands of hosts earning extra income on Nairabnb
        </p>
        <HostOnboardingButton secondary>
          Start your hosting journey
        </HostOnboardingButton>
        <p className="text-white">
          Have questions?{" "}
          <span className="underline">Contact our host support team</span>
        </p>
      </div>
    </div>
  );
};

export default BecomeHostMove;
