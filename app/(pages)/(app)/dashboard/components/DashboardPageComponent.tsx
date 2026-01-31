"use client";

import { CheckCircle, DollarSign, Home, Star } from "lucide-react";
import MetricsSecton from "./MetricsSecton";
import TopAction from "./TopAction";
import { formatCurrency } from "@/app/lib/helpers";
import SuperHostStatus from "./SuperHostStatus";

const metricsData = [
  {
    label: "Total Earnings",
    icon: <DollarSign size={18} className="text-green-500" />,
    data: formatCurrency(1245000),
    metric: "+15%",
  },
  {
    label: "Active Listing",
    icon: <Home size={18} className="text-blue-500" />,
    data: 3,
  },
  {
    label: "Total Bookings",
    icon: <CheckCircle size={18} className="text-purple-500" />,
    data: 47,
    metric: "+8",
  },
  {
    label: "Avg. Rating",
    icon: <Star size={18} className="text-orange-500" />,
    data: 4.8,
    metric: "+0.2",
  },
];

const DashboardPageComponent = () => {
  return (
    <>
      <TopAction />
      <MetricsSecton data={metricsData} />
      <SuperHostStatus />
    </>
  );
};

export default DashboardPageComponent;
