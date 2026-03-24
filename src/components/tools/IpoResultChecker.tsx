import { TrendingUp, Clock } from "lucide-react";

export function IpoResultChecker() {
  return (
    <div className="space-y-4">
      <div className="bg-card rounded-xl border border-border p-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
          <TrendingUp className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-bold text-foreground">IPO Result Checker</h3>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warning/10 border border-warning/20">
          <Clock size={16} className="text-warning" />
          <span className="text-sm font-semibold text-warning">Coming Soon</span>
        </div>
        <p className="text-muted-foreground text-sm max-w-sm mx-auto">
          Check your IPO allotment results instantly. We're setting up the data — this feature will be live very soon!
        </p>
      </div>
    </div>
  );
}
