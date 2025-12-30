import { Shield, Users } from "lucide-react";

const TrustBadge = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4 text-[10px] sm:text-xs text-muted-foreground">
      <div className="flex items-center gap-1 sm:gap-1.5">
        <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
        <span className="whitespace-nowrap">Local plumbers only</span>
      </div>
      <div className="hidden sm:block w-px h-4 bg-border" />
      <div className="flex items-center gap-1 sm:gap-1.5">
        <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
        <span className="whitespace-nowrap">No forms, no apps</span>
      </div>
      <div className="hidden sm:block w-px h-4 bg-border" />
      <div className="flex items-center gap-1 sm:gap-1.5">
        <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
        <span className="whitespace-nowrap">Free for customers</span>
      </div>
      <div className="hidden sm:block w-px h-4 bg-border" />
      <div className="flex items-center gap-1 sm:gap-1.5">
        <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
        <span className="whitespace-nowrap">Built for South Africa 🇿🇦</span>
      </div>
    </div>
  );
};

export default TrustBadge;
