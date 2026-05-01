import { MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { companyInfo } from "@/data/products";

const WhatsAppButton = () => {
  const { t } = useTranslation();
  const message = encodeURIComponent(t("whatsapp.message"));

  return (
    <a
      href={`https://wa.me/${companyInfo.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-105 group"
      aria-label={t("whatsapp.label")}
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden md:inline font-medium">{t("whatsapp.label")}</span>
    </a>
  );
};

export default WhatsAppButton;