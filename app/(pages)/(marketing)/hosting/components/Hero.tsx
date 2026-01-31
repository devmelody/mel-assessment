import Image from "next/image";
import heroImage from "@/app/images/hostImage.jpg";
import HostOnboardingButton from "@/app/Components/HostOnboardingButton";

const Hero = () => {
  return (
    <div className="relative isolate aspect-square max-h-125 w-full p-6 md:p-12 flex flex-col justify-end gap-2 rounded-4xl overflow-hidden">
      <h1 className="text-white  tracking-tight">
        Turn your space into income
      </h1>
      <p className="text-white max-w-xl text-xl">
        List your property on Nairabnb and start earning money from your extra
        space
      </p>
      <HostOnboardingButton>Get Started</HostOnboardingButton>
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0)_100%)] -z-10"></div>
      <div className="absolute inset-0 -z-20">
        <Image
          src={heroImage}
          alt="Turn your space into income"
          className="size-full object-cover"
          unoptimized
          placeholder="blur"
        />
      </div>
    </div>
  );
};

export default Hero;
