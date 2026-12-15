import { AudioLines, ExternalLink, Mic } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const HF_PROFILE = "https://huggingface.co/gustapoll";

const models = [
  { language: "Bororo", slug: "bororo" },
  { language: "Enawenê-Nawê", slug: "enawenenawe" },
  { language: "Paresi", slug: "paresi" },
  { language: "Xavante", slug: "xavante" },
];

const ModelsList = () => {
  const { t } = useLanguage();

  const kinds = [
    { prefix: "asr", label: t.models.asr, Icon: Mic },
    { prefix: "tts", label: t.models.tts, Icon: AudioLines },
  ];

  return (
    <div id="models" className="max-w-4xl mx-auto mt-16 scroll-mt-24">
      <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">{t.models.title}</h3>
      <p className="text-muted-foreground mb-6">{t.models.description}</p>

      <div className="grid sm:grid-cols-2 gap-4">
        {models.map(({ language, slug }) => (
          <div key={slug} className="p-6 rounded-2xl bg-card border border-border shadow-soft">
            <h4 className="font-display font-semibold text-lg mb-3">{language}</h4>
            <ul className="space-y-2">
              {kinds.map(({ prefix, label, Icon }) => (
                <li key={prefix}>
                  <a
                    href={`${HF_PROFILE}/${prefix}-${slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="text-sm text-muted-foreground mt-4">{t.models.note}</p>
      <a
        href={HF_PROFILE}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 mt-3 text-sm text-primary hover:underline"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        {t.models.viewAll}
      </a>
    </div>
  );
};

export default ModelsList;
