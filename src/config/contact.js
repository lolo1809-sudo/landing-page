export const CONTACT_CONFIG = {
  whatsappNumber: "2646045179",
  instagramUrl: "https://www.instagram.com/_lolo.lopez_/",
  gmailAddress: "lonalo1809@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/lorenzo-lopez-8608b4257/",
  demoUrl: "https://demo.nexogim.workers.dev/",
  demoCredentials: {
    email: "demo@gmail.com",
    password: "demo2026",
  },
};

export function getWhatsAppPlanUrl(planName) {
  const text = `Hola, quiero consultar por el ${planName} de NexoGim para mi gimnasio.`;
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function getWhatsAppDirectUrl() {
  const text = "Hola, quiero hacer una consulta sobre NexoGim.";
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
