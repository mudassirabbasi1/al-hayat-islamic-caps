export const STORE = {
  name: "Al Hayat Islamic Caps",
  shortName: "Al Hayat",
  siteUrl: "https://al-hayat-islamic-caps.vercel.app",
  currency: "PKR",
  whatsappDisplay: "03194089722",
  whatsappInternational: "923194089722",
  instagramUrl: "",
  location: "Karachi, Pakistan",
  delivery: {
    areas: ["Karachi"],
    charge: 200,
    firstOrderFree: true,
    estimatedTime: "",
    message: "Currently delivering across Karachi. Contact us on WhatsApp to confirm service in your area."
  },
  payments: {
    easypaisa: { enabled: true, label: "Easypaisa", number: "03194089722", accountTitle: "Usman Ghani" },
    cashOnDelivery: { enabled: false, label: "Cash on Delivery" },
    jazzcash: { enabled: false, label: "JazzCash", number: "", accountTitle: "" }
  },
  policies: {
    delivery: "Currently delivering across Karachi. Delivery timing is confirmed on WhatsApp before dispatch.",
    exchange: "Please contact us on WhatsApp before ordering if you need exchange-policy details. Confirmed terms will be added here by the store owner.",
    damaged: "If an item arrives damaged, keep the packaging and contact us on WhatsApp with clear photos so we can review the issue.",
    returns: "Returns and refund terms are confirmed on WhatsApp before order placement. Detailed store policy will be added here by the owner."
  },
  products: [
    { id:"habibi", name:"Habibi", variant:"Black", price:1100, image:"/products/black.jpeg", additionalImages:[], shortDescription:"A distinctive black Islamic cap for prayer and everyday wear.", material:"Material details are not yet confirmed. Ask us before ordering.", fit:"Exact measurements are not yet available.", comfort:"Fit guidance is available on WhatsApp.", care:"Care instructions are not yet confirmed. Ask us before ordering.", stock:"in-stock" },
    { id:"la-sani", name:"La Sani", variant:"Grey", price:1100, image:"/products/grey.jpeg", additionalImages:[], shortDescription:"A grey Islamic cap with a distinctive stitched pattern.", material:"Material details are not yet confirmed. Ask us before ordering.", fit:"Exact measurements are not yet available.", comfort:"Fit guidance is available on WhatsApp.", care:"Care instructions are not yet confirmed. Ask us before ordering.", stock:"in-stock" },
    { id:"shuja", name:"Shuja", variant:"Cream", price:1100, image:"/products/cream.jpeg", additionalImages:[], shortDescription:"A cream Islamic cap with a warm geometric stitch design.", material:"Material details are not yet confirmed. Ask us before ordering.", fit:"Exact measurements are not yet available.", comfort:"Fit guidance is available on WhatsApp.", care:"Care instructions are not yet confirmed. Ask us before ordering.", stock:"in-stock" },
    { id:"rumman", name:"Rumman", variant:"White", price:1100, image:"/products/white.jpeg", additionalImages:[], shortDescription:"A white Islamic cap for Salah, Jummah and special occasions.", material:"Material details are not yet confirmed. Ask us before ordering.", fit:"Exact measurements are not yet available.", comfort:"Fit guidance is available on WhatsApp.", care:"Care instructions are not yet confirmed. Ask us before ordering.", stock:"in-stock" },
    { id:"saltanat", name:"Saltanat", variant:"Light Grey", price:1100, image:"/products/light-grey.jpeg", additionalImages:[], shortDescription:"A light-grey Islamic cap with a structured geometric pattern.", material:"Material details are not yet confirmed. Ask us before ordering.", fit:"Exact measurements are not yet available.", comfort:"Fit guidance is available on WhatsApp.", care:"Care instructions are not yet confirmed. Ask us before ordering.", stock:"in-stock" }
  ],
  faqs: [
    ["What sizes are available?", "Exact size measurements are not yet listed. Message us on WhatsApp and we’ll help you choose the right fit."],
    ["Do you deliver outside Karachi?", "The store is currently configured for Karachi delivery only."],
    ["How long does delivery take?", "Delivery time is confirmed on WhatsApp based on your Karachi area and product availability."],
    ["How can I pay?", "Easypaisa is currently enabled. Your order is confirmed on WhatsApp after payment verification."],
    ["Can I exchange a cap?", "Please contact us before ordering for the current exchange terms."],
    ["Can I order more than one design?", "Yes. Add any combination of available designs and quantities to your bag."],
    ["How do I choose the correct size?", "Contact us on WhatsApp and we’ll help you choose the right fit."],
    ["How do I contact Al Hayat?", "Use any WhatsApp button on this site to message us directly."]
  ],
  reviews: []
};
