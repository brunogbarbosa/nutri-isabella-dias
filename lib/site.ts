export const site = {
  name: "Isabella Dias",
  profession: "Nutricionista",
  title: "Isabella Dias | Nutricionista em Manaus — esportiva, clínica e comportamental",
  // WhatsApp confirmado no link da bio do Instagram (@isabelladiaspe):
  // bio.site/isabelladiasnutri aponta para wa.me/5592995083072
  // (consulta online e presencial).
  phone: "5592995083072",
  displayPhone: "+55 92 99508-3072",
  contactUrl: "https://wa.me/5592995083072",
  instagram: "https://www.instagram.com/isabelladiaspe/",
  instagramHandle: "@isabelladiaspe",
  description:
    "Isabella Dias, nutricionista em Manaus (AM), com atendimento presencial e online. Nutrição esportiva, clínica e comportamental, sem culpa e com constância.",
};

export function bookingLink(kind?: "presencial" | "online") {
  const message = encodeURIComponent(
    kind === "presencial"
      ? "Oi, Isabella! Vim pelo seu site e gostaria de agendar uma consulta presencial em Manaus."
      : kind === "online"
        ? "Oi, Isabella! Vim pelo seu site e gostaria de agendar uma consulta online."
        : "Oi, Isabella! Vim pelo seu site e gostaria de informações para agendar uma consulta.",
  );
  return `https://wa.me/${site.phone}?text=${message}`;
}
