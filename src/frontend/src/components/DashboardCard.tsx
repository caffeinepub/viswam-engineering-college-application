import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

interface DashboardCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  onClick: () => void;
  gradient: string;
}

export default function DashboardCard({ title, description, icon, onClick, gradient }: DashboardCardProps) {
  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl bg-card border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 text-left"
    >
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
      
      {/* Content */}
      <div className="relative p-8">
        <div className="mb-4 text-primary group-hover:scale-110 transition-transform inline-block">
          {icon}
        </div>
        <h3 className="text-2xl font-bold mb-3 text-card-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>
        <div className="flex items-center text-primary font-medium group-hover:gap-3 gap-2 transition-all">
          <span>Learn More</span>
          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </button>
  );
}
