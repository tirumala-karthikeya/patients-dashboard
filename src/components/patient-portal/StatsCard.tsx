import { Card } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: number;
  icon: any;
  color: string;
}

export const StatsCard = ({ title, value, icon: Icon, color }: StatsCardProps) => (
  <Card className="p-6 bg-gradient-to-br from-card to-secondary/30 border-0 shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-scale-in">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-muted-foreground text-sm font-medium">{title}</p>
        <p className="text-3xl font-bold text-foreground mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-xl bg-gradient-to-br ${color} shadow-lg animate-float`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
    </div>
  </Card>
); 