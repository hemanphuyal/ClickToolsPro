import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { tools, categories, getAvailableTools } from "@/lib/tools-data";
import { useApp } from "@/contexts/AppContext";
import { ToolCard } from "@/components/tools/ToolCard";
import { TrendingUp, Trophy, Vote, ChevronRight } from "lucide-react";

interface IndexProps {
  user: any;
  onReady?: () => void;
}

export default function Index({ user, onReady }: IndexProps) {
  const { language, t } = useApp();
  const navigate = useNavigate();


  useEffect(() => {
    if (onReady) {
      const handle = requestAnimationFrame(() => onReady());
      return () => cancelAnimationFrame(handle);
    }
  }, [onReady]);

  const availableTools = getAvailableTools();
  const topTools = availableTools.slice(0, 8);
  const comingSoonTools = tools.filter(t => t.status === "coming-soon");
  const firstName = user?.displayName ? user.displayName.split(" ")[0] : null;

  const quickServices = [
    { icon: Vote, label: "Nepal Election 2082", labelNp: "नेपाल निर्वाचन २०८२", subtitle: "House of Representative Election 2082", subtitleNp: "प्रतिनिधि सभा निर्वाचन २०८२", color: "text-sky-400", bg: "bg-sky-500/10", border: "border-sky-500/15" },
  ];

  return (
    <div className="px-4 py-5 animate-page-enter">

      {/* Welcome greeting */}
      {firstName && (
        <div className="mb-5 px-0.5">
          <p className="text-sm text-muted-foreground tracking-[-0.01em]">
            {t("index.welcome")},&nbsp;
            <span className="text-foreground font-bold">{firstName} 👋</span>
          </p>
        </div>
      )}

      {/* ── Top Tools ─────────────────────────────────── */}
      <section className="mb-7">
        <SectionHeader title={t("section.top")} />
        <div className="bg-card rounded-2xl border border-border/30 p-3 shadow-card">
          <div className="grid grid-cols-4 gap-0 stagger-children">
            {topTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Quick Services ────────────────────────────── */}
      <section className="mb-7">
        <SectionHeader title={language === "np" ? "सेवाहरू" : "Quick Services"} />
        <div className="space-y-2.5">
          {quickServices.map((service) => (
            <div
              key={service.label}
              onClick={() => navigate("/nepalelection")}
              className={`relative flex items-center gap-3 rounded-2xl border ${service.border} bg-card p-3.5 overflow-hidden active:scale-[0.97] transition-all duration-150 cursor-pointer shadow-card`}
            >
              <div className={`w-10 h-10 rounded-[12px] ${service.bg} border ${service.border} flex items-center justify-center shrink-0`}>
                <service.icon className={`w-[18px] h-[18px] ${service.color}`} strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-bold text-foreground leading-normal truncate tracking-[-0.01em]">
                  {language === "np" ? service.labelNp : service.label}
                </p>
                <span className="text-[10px] text-muted-foreground/50 leading-normal truncate block">
                  {language === "np" ? service.subtitleNp : service.subtitle}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground/30 shrink-0" />
            </div>
          ))}
        </div>
      </section>

      {/* ── Coming Soon ───────────────────────────────── */}
      {comingSoonTools.length > 0 && (
        <section className="mb-7">
          <SectionHeader title={t("status.coming")} />
          <div className="bg-card rounded-2xl border border-border/30 p-3 opacity-50">
            <div className="grid grid-cols-4 gap-0 stagger-children">
              {comingSoonTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Categories ────────────────────────────────── */}
      {categories
        .filter(c => c.id !== "all")
        .map(cat => ({ ...cat, tools: tools.filter(tool => tool.category === cat.id) }))
        .filter(cat => cat.tools.length > 0)
        .map((category) => (
          <section key={category.id} className="mb-7">
            <SectionHeader title={language === "np" ? category.labelNp : category.label} />
            <div className="bg-card rounded-2xl border border-border/30 p-3 shadow-card">
              <div className="grid grid-cols-4 gap-0 stagger-children">
                {category.tools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
          </section>
        ))}

      {/* Bottom breathing room */}
      <div className="h-2" />
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 mb-3 px-0.5">
      <h2 className="text-[11px] font-extrabold text-muted-foreground/50 tracking-[0.08em] uppercase">{title}</h2>
      <div className="flex-1 h-px bg-border/40" />
    </div>
  );
}
