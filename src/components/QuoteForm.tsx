import { FormEvent, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useSite } from "@/lib/site";

const empty = { name: "", email: "", phone: "", nif: "", message: "" };

// Mesmo destino que o formulário anterior (Formspree)
const QuoteForm = () => {
  const { t } = useSite();
  const { toast } = useToast();
  const [data, setData] = useState(empty);
  const [sending, setSending] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const response = await fetch("https://formspree.io/f/xykkyeak", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _replyto: data.email, _subject: `Nova mensagem de contato de ${data.name}` }),
      });
      if (!response.ok) throw new Error(String(response.status));
      toast({ title: t("contact.form.success"), description: t("contact.form.successDescription") });
      setData(empty);
    } catch {
      toast({ title: t("contact.form.error"), description: t("contact.form.errorDescription"), variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  const field = (name: keyof typeof empty, key: string, type = "text", required = true) => (
    <label>
      {t(`contact.form.${key}`)}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={t(`contact.form.${key}Placeholder`)}
        value={data[name]}
        onChange={(e) => setData({ ...data, [name]: e.target.value })}
      />
    </label>
  );

  return (
    <form onSubmit={submit}>
      {field("name", "name")}
      {field("email", "email", "email")}
      {field("phone", "phone", "tel")}
      {field("nif", "cnpj", "text", false)}
      <label className="full">
        {t("contact.form.message")}
        <textarea
          name="message"
          rows={4}
          required
          placeholder={t("contact.form.messagePlaceholder")}
          value={data.message}
          onChange={(e) => setData({ ...data, message: e.target.value })}
        />
      </label>
      <button type="submit" className="btn n full" disabled={sending}>
        {sending ? t("contact.form.sending") : t("contact.form.submit")}
      </button>
    </form>
  );
};

export default QuoteForm;
