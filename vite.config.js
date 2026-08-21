import { defineConfig } from "vite";
import { STORE } from "./store-config.js";

const structuredData = [
  { "@context":"https://schema.org", "@type":"Organization", name:STORE.name, url:STORE.siteUrl, logo:`${STORE.siteUrl}/logo.jpeg`, address:{"@type":"PostalAddress",addressLocality:"Karachi",addressCountry:"PK"}, contactPoint:{"@type":"ContactPoint",telephone:`+${STORE.whatsappInternational}`,contactType:"customer service"} },
  { "@context":"https://schema.org", "@type":"WebSite", name:STORE.name, url:STORE.siteUrl },
  ...STORE.products.map(p=>({ "@context":"https://schema.org", "@type":"Product", name:`${p.name} — ${p.variant}`, description:p.shortDescription, image:`${STORE.siteUrl}${p.image}`, brand:{"@type":"Brand",name:STORE.shortName}, offers:{"@type":"Offer",url:`${STORE.siteUrl}/#collection`,priceCurrency:STORE.currency,price:String(p.price),availability:p.stock==="in-stock"?"https://schema.org/InStock":"https://schema.org/OutOfStock",itemCondition:"https://schema.org/NewCondition"} }))
];

export default defineConfig({
  plugins:[{name:"al-hayat-static-seo",transformIndexHtml:{order:"pre",handler(){return [{tag:"script",attrs:{type:"application/ld+json"},children:JSON.stringify(structuredData),injectTo:"head"}]}}}]
});
