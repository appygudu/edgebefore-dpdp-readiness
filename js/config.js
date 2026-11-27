/* Edit URLs when Razorpay Payment Links exist. Leave empty until then. */
window.EB_DPDP = {
  siteUrl: "https://edgebefore-dpdp-readiness.vercel.app",
  brand: "EdgeBefore",
  brandUrl: "https://www.edgebefore.com",
  email: "info@edgebefore.com",
  grievanceEmail: "grievance@edgebefore.com",
  pack: {
    name: "DPDP Starter Template Pack",
    priceInr: 1499,
    razorpayUrl: ""
  },
  session: {
    title: "DPDP readiness live session",
    dateLabel: "Saturday, 12 December 2026, 11:00 AM IST",
    duration: "90 minutes",
    priceInr: 999,
    registerUrl: "",
    status: "A 90-minute, AI-presented session premiering Saturday, 12 December 2026 at 11:00 AM IST. Checkout is not open yet: the Buy button will be enabled when the Razorpay payment link is added."
  },
  setup: {
    starter: { name: "DPDP Setup Starter", priceInr: 4999, days: 3, razorpayUrl: "" },
    standard: { name: "DPDP Setup Standard", priceInr: 12999, days: 5, razorpayUrl: "" },
    complete: { name: "DPDP Setup Complete", priceInr: 29999, days: 10, razorpayUrl: "" },
    hindiAddon: { name: "Hindi add-on", priceInr: 2999, razorpayUrl: "", note: "Optional add-on for Starter and Standard." }
  },
  sources: {
    act: "https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf",
    rules: "https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf",
    commencement: "https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf"
  }
};
