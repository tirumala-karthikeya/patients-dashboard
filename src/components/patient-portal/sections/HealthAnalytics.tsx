import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HealthMetric } from "../types";

interface HealthAnalyticsProps {
  healthMetrics: HealthMetric[];
  handleAddHealthMetric: () => void;
}

export const HealthAnalytics = ({ healthMetrics, handleAddHealthMetric }: HealthAnalyticsProps) => {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Health Analytics</h1>
        <Button 
          className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all"
          onClick={handleAddHealthMetric}
        >
          ➕ Add Metric
        </Button>
      </div>
      
      {/* Health Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {healthMetrics.map((metric, index) => (
          <Card 
            key={metric.id} 
            className="p-6 shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-scale-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground capitalize">
                {metric.type.replace('_', ' ')}
              </h3>
              <div className={`p-2 rounded-full ${
                metric.trend === "up" ? "bg-red-100 text-red-600" :
                metric.trend === "down" ? "bg-green-100 text-green-600" :
                "bg-blue-100 text-blue-600"
              }`}>
                {metric.trend === "up" ? "↗️" : metric.trend === "down" ? "↘️" : "→"}
              </div>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">{metric.value}</p>
              <p className="text-sm text-muted-foreground">{metric.unit}</p>
              <p className="text-xs text-muted-foreground mt-2">📅 {metric.date}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Health Goals */}
      <Card className="p-6 shadow-card">
        <h2 className="text-xl font-semibold text-foreground mb-4">Health Goals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-foreground font-medium">Weight Goal</span>
              <span className="text-sm text-muted-foreground">68 kg</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
            <p className="text-sm text-muted-foreground">75% complete</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-foreground font-medium">Blood Pressure Goal</span>
              <span className="text-sm text-muted-foreground">120/80 mmHg</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '90%' }}></div>
            </div>
            <p className="text-sm text-muted-foreground">90% complete</p>
          </div>
        </div>
      </Card>
    </div>
  );
}; 