export const company = {
  name: "ARC Aircon Service",
  parent: "AR Contractor Pte Ltd",
  headline: "Affordable, Trusted Aircon Servicing & Chemical Wash in Singapore",
  description: "Islandwide aircon care for HDB, Condo, and Landed homes. Transparent pricing with no GST, no hidden costs, and no advance payment required.",
  phone: { display: "+65 8963 9222", e164: "+6589639222" },
  whatsapp: "https://wa.me/6589639222",
  email: "info@arcontractor.com.sg",
  address: "27 Woodlands Industrial Park E1, #03-16, Singapore 757718",
  hours: "Open Daily 8:00 AM – 6:00 PM",
  experience: "10+",
  rating: "4.9",
  reviewCount: "116+",
  story: "As the dedicated air-conditioning division of AR Contractor Pte Ltd, ARC Aircon Service delivers reliable, mess-free maintenance across Singapore. Whether your aircon is leaking water, blowing warm air, or due for routine cleaning, our certified technicians restore peak cooling fast.",
};

export const reviews = [
  "ARC air-con service technicians Mr Sohel & Mr Ontor did an excellent, thorough job and patiently explained how to solve the issue. Highly recommended!",
  "Prompt response on WhatsApp, arrived right on time, and fixed my leaking bedroom aircon cleanly with no hidden charges.",
] as const;

export const services = [
  {
    slug: "general-servicing",
    title: "General Servicing (Normal Wash)",
    price: "From $18 / unit (or $47 for 2 units)",
    rates: [35, 47, 59, 71, 83],
    summary: "Thorough cleaning of air filters, front panels, drainage trays, and vacuuming of drainage pipes to improve airflow and reduce electricity bills.",
  },
  {
    slug: "chemical-wash",
    title: "Aircon Chemical Wash",
    price: "$40 (1 unit) | $60 (2 units) | $90 (3 units)",
    rates: [40, 60, 90, 120, 150],
    summary: "Deep chemical cleaning of evaporator coils and fan blowers to eliminate stubborn dust, mold, bad odors, and weak cooling.",
  },
  {
    slug: "full-chemical-overhaul",
    title: "Full Chemical Overhaul",
    price: "$99 (1 unit) | $179 (2 units) | $268 (3 units)",
    rates: [99, 179, 268, 358, 447],
    summary: "Complete dismantling of the indoor fan coil unit to flush out jelly buildup, stop persistent water leaks, and restore factory-level cooling power.",
  },
] as const;
