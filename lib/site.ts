export const site = {
  name: "Naiana Brito",
  profession: "Nutricionista",
  title: "Naiana Brito | Nutricionista em Anápolis/GO",
  // WhatsApp confirmado no link público da bio do Instagram
  // (@naiananutrianapolis, botão "Whatsapp" -> wa.me/5562992779335).
  phone: "5562992779335",
  displayPhone: "(62) 99277-9335",
  contactUrl: "https://wa.me/5562992779335",
  instagram: "https://www.instagram.com/naiananutrianapolis/",
  instagramHandle: "@naiananutrianapolis",
  description:
    "Naiana Brito, nutricionista clínica e esportiva em Anápolis/GO. Nutrição para a vida real: qualidade de vida com dieta acessível, que cabe na sua rotina. Agendamento pelo WhatsApp.",
};

export function whatsappLink(
  message = "Olá, Naiana! Gostaria de agendar uma consulta de nutrição. Quais horários estão disponíveis?",
) {
  if (!site.phone) return site.contactUrl;
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}
