import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="animate-slideInLeft">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4 sm:mb-6">
              Secure and Simple Money Transfers
            </h1>
            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              PeerPay is a modern peer-to-peer wallet that lets you send and receive money instantly. 
              Built with Next.js and powered by secure database transactions.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link href="/dashboard">
              <Button  size="default" className="text-sm sm:text-base bg-purple-500 hover:bg-purple-800">
                Get Started
              </Button>
              </Link>
              <Link href="/demo">
              <Button variant="outline" size="default" className="text-sm sm:text-base">
                View Demo
              </Button>
              </Link>
            </div>
          </div>

          {/* Right Column - Mock Dashboard */}
          <div className="relative animate-slideInRight">
            <Card className="bg-linear-to-br from-gray-50 to-white hover:scale-105 transition-transform duration-300">
              <CardContent className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                {/* Balance Card */}
                <Card className="animate-popIn delay-100">
                  <CardHeader className="p-4 sm:p-6">
                    <p className="text-xs sm:text-sm text-gray-500 mb-2">Current Balance</p>
                    <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Rs 3,245.80</p>
                  </CardHeader>
                </Card>

                {/* Transfer Form */}
                <Card className="animate-popIn delay-200">
                  <CardHeader className="p-4 sm:p-6 pb-3">
                    <CardTitle className="text-xs sm:text-sm">Send Money</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6 pt-0 space-y-3">
                    <div>
                      <label className="text-xs text-gray-600 block mb-1">Recipient</label>
                      <Input placeholder="user@example.com" disabled value="user@example.com" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600 block mb-1">Amount</label>
                      <Input placeholder="₹100.00" disabled value="₹100.00" />
                    </div>
                    <Button className="w-full" size="sm">
                      Transfer
                    </Button>
                  </CardContent>
                </Card>

                {/* Transaction List */}
                <Card className="animate-popIn delay-300">
                  <CardHeader className="p-3 sm:p-4 pb-2">
                    <CardTitle className="text-xs sm:text-sm">Recent Transactions</CardTitle>
                  </CardHeader>
                  <CardContent className="p-3 sm:p-4 pt-2 space-y-2 sm:space-y-3">
                    <div className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200 cursor-pointer">
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <Badge variant="default" size="lg" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full hover:scale-110 transition-transform duration-200">
                          <span className="text-xs font-semibold">SM</span>
                        </Badge>
                        <div>
                          <p className="text-xs sm:text-sm font-medium text-gray-900">Sarah Miller</p>
                          <p className="text-xs text-gray-500">Today</p>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-green-600">+₹250</p>
                    </div>
                    <div className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200 cursor-pointer">
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <Badge variant="default" size="lg" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full hover:scale-110 transition-transform duration-200">
                          <span className="text-xs font-semibold">JD</span>
                        </Badge>
                        <div>
                          <p className="text-xs sm:text-sm font-medium text-gray-900">John Davis</p>
                          <p className="text-xs text-gray-500">Yesterday</p>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-gray-700">-₹75</p>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
