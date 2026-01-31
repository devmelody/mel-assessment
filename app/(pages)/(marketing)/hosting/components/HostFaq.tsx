const faqs = [
  {
    q: "How much can I earn as a host?",
    a: "Earnings vary based on location, property type, and season. Average hosts in Lagos earn ₦45,000-₦150,000 per month",
  },
  {
    q: "Is my property protected?",
    a: "Yes! Every booking includes ₦100M property damage protection and ₦50M liability insurance at no cost to you.",
  },
  {
    q: "How do I get paid?",
    a: "Payments are sent directly to your bank account 24 hours after guest check-in via Paystack or Flutterwave.",
  },
  {
    q: "Can I choose who stays at my place?",
    a: "Absolutely! You can review guest profiles and decline any reservation request.",
  },
];
const HostFaq = () => {
  return (
    <div className="pb-14">
      <h2 className="text-center">Frequently asked questions</h2>
      <div className="mt-8 flex flex-col gap-4">
        {faqs.map(({ a, q }, idx) => {
          return (
            <div className="bg-white p-6 rounded-lg" key={idx}>
              <p className="text-text font-medium">{q}</p>
              <p>{a}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HostFaq;
