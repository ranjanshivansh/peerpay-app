import DashboardLayout from "@/components/common/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Footer from "@/components/common/Footer";

const transactions = [
  {
    id: 1,
    name: "Raj Kumar",
    initials: "RK",
    date: "Today",
    amount: 250,
    type: "received",
  },
  {
    id: 2,
    name: "Ayush Tiwary",
    initials: "AT",
    date: "Yesterday",
    amount: -75,
    type: "sent",
  },
];

export default function DashboardPage() {
  return (
    <>
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Balance Card */}
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 mb-2">Current Balance</p>
            <h2 className="text-4xl font-bold text-gray-900">Rs 3,245.80</h2>
          </CardContent>
        </Card>

        {/* Send Money Form */}
        <Card>
          <CardHeader>
            <CardTitle>Send Money</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="recipient">Recipient</Label>
              <Input
                id="recipient"
                type="email"
                placeholder="user@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="text"
                placeholder="₹100.00"
              />
            </div>
            <Button className="w-full bg-black hover:bg-gray-800 text-white">
              Transfer
            </Button>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-black text-white text-sm font-semibold">
                        {transaction.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.name}</p>
                      <p className="text-sm text-gray-500">{transaction.date}</p>
                    </div>
                  </div>
                  <p
                    className={`font-semibold ${
                      transaction.amount > 0
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {transaction.amount > 0 ? "+" : ""}₹{Math.abs(transaction.amount)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
    <Footer/>
    </>
  );
}
