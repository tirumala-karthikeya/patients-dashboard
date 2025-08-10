import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BillingRecord } from "../types";

interface BillingProps {
  billingRecords: BillingRecord[];
  handleViewBillingDetails: (billingId: string) => void;
  handlePayBill: (billingId: string) => void;
  setShowBillingModal: (show: boolean) => void;
}

export const Billing = ({ 
  billingRecords, 
  handleViewBillingDetails, 
  handlePayBill, 
  setShowBillingModal 
}: BillingProps) => {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Billing & Payments</h1>
        <Button 
          variant="outline" 
          className="hover:bg-primary hover:text-primary-foreground transition-colors"
          onClick={() => setShowBillingModal(true)}
        >
          💳 Payment Methods
        </Button>
      </div>
      
      {/* Billing Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700 font-medium">Total Paid</p>
              <p className="text-2xl font-bold text-green-800">$225.50</p>
            </div>
            <div className="p-3 bg-green-500 rounded-xl">
              <span className="text-white text-2xl">✅</span>
            </div>
          </div>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-700 font-medium">Pending</p>
              <p className="text-2xl font-bold text-yellow-800">$120.00</p>
            </div>
            <div className="p-3 bg-yellow-500 rounded-xl">
              <span className="text-white text-2xl">⏳</span>
            </div>
          </div>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700 font-medium">This Month</p>
              <p className="text-2xl font-bold text-blue-800">$345.50</p>
            </div>
            <div className="p-3 bg-blue-500 rounded-xl">
              <span className="text-white text-2xl">📊</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Billing Records */}
      <Card className="p-6 shadow-card">
        <h2 className="text-xl font-semibold text-foreground mb-4">Recent Billing Records</h2>
        <div className="space-y-4">
          {billingRecords.map((record, index) => (
            <div 
              key={record.id} 
              className="p-4 bg-gradient-to-r from-background to-secondary/50 rounded-lg border border-border hover:shadow-md transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-foreground">{record.service}</h3>
                <div className="flex items-center space-x-2">
                  <Badge 
                    variant={record.status === "paid" ? "default" : record.status === "pending" ? "secondary" : "destructive"}
                  >
                    {record.status}
                  </Badge>
                  <span className="text-lg font-bold text-foreground">${record.amount.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">📅 {record.date}</p>
                  <p className="text-sm text-muted-foreground">Invoice: {record.invoiceNumber}</p>
                  {record.paymentMethod && (
                    <p className="text-sm text-muted-foreground">💳 {record.paymentMethod}</p>
                  )}
                </div>
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleViewBillingDetails(record.id)}
                  >
                    View Details
                  </Button>
                  {record.status === "pending" && (
                    <Button 
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => handlePayBill(record.id)}
                    >
                      Pay Now
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}; 