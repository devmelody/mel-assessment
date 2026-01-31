import { MapPin, Star } from "lucide-react";

const successStories = [
  {
    name: "Adebayo O.",
    location: "Lagos",
    rating: 5,
    review:
      "Hosting on Nairabnb has been a game-changer. I earn ₦80,000 monthly from my spare room!",
  },
  {
    name: "Chioma N.",
    location: "Abuja",
    rating: 5,
    review:
      "The platform is easy to use and the support team is always helpful. Highly recommend!",
  },
  {
    name: "Ibrahim M.",
    location: "Port Harcourt",
    rating: 5,
    review:
      "I love meeting guests from around the world. It's rewarding both financially and culturally.",
  },
];
const HostSuccessStories = () => {
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          size={16}
          className={
            i < rating ? "fill-yellow-500 stroke-0" : "text-border-text"
          }
        />,
      );
    }
    return stars;
  };
  return (
    <div className="">
      <h2 className="text-center">Host Success Stories</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 *:bg-white gap-6 ">
        {successStories.map(({ location, name, rating, review }, idx) => {
          return (
            <div key={idx} className="p-6 flex flex-col gap-3 rounded-lg">
              <div className="flex gap-2 items-center">
                <div className="size-12 bg-black rounded-full"></div>
                <div className="flex flex-col">
                  {name}
                  <div className="flex text-sm items-center gap-1">
                    <MapPin size={16} />
                    <p>{location}</p>
                  </div>
                </div>
              </div>
              <div className="flex">{renderStars(rating)}</div>
              <div>{review}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HostSuccessStories;
