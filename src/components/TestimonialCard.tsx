import { Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: "customer" | "plumber";
  location?: string;
}

const TestimonialCard = ({ quote, author, role, location }: TestimonialCardProps) => {
  return (
    <div className="bg-card rounded-xl p-3 shadow-soft border border-border/50">
      <div className="flex gap-0.5 mb-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3 h-3 fill-accent text-accent" />
        ))}
      </div>
      <p className="text-xs text-foreground leading-relaxed mb-2">"{quote}"</p>
      {author && (
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${
            role === "customer" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"
          }`}>
            {role === "customer" ? "👤" : "🔧"}
          </div>
          <div>
            <p className="text-[11px] font-medium text-foreground">
              {author}{location && `, ${location}`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestimonialCard;
