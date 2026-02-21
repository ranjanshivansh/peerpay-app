"use client"
import DashboardLayout from "@/components/common/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Footer from "@/components/common/Footer";
import axios from "axios";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import z, { email } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/options";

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

// const handleTransactions=async(data:)=>{
//   const response=await axios.post("/api/transfer",{
//     email:
//   })
// }

const transferSchema = z
  .object({
    email: z
      .string()
      .min(1, { message: "Email is required" })
      .email({ message: "Invalid email address" }),
     amount:z.string(),
      note:z.string().max(200).optional()
  })
export default async function DashboardPage() {
  const form=useForm<z.infer<typeof transferSchema>>({
    resolver:zodResolver(transferSchema),defaultValues:{
      email:"",
      amount:"",
      note:"",
    }
  })

  const onSubmTransfer=async(data:z.infer<typeof transferSchema>)=>{
    try{
      const response=await axios.post("/api/transfer",{
        email:data.email,
        amount:data.amount
      })
      toast.success("Transaction is successful")
    }catch(error:any){
      console.log(data);
      const errorMessage=error.response?.data?.error || "Failed to transfer. Please try again.";
      toast.error(errorMessage);
    }
  }

  const session=await getServerSession(authOptions);
  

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
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmTransfer)} className="space-y-2">
              <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
              <FormItem>
              <FormLabel>Recipient</FormLabel>
              <FormControl>
              <Input
                id="recipient"
                type="email"
                placeholder="user@example.com" {...field}
              />
              </FormControl>
              <FormMessage/>
            </FormItem>)}/>

            <div className="space-y-2">
            <FormField
              control={form.control}
              name="amount"
              render={({field})=>(
              <FormItem>
              <FormLabel>Amount</FormLabel>
              <FormControl>
              <Input
                id="amount"
                type="text"
                placeholder="₹100.00" {...field}
              />
              </FormControl>
              <FormMessage/>
              </FormItem>)}/>
            </div>
            <Button type="submit" className="w-full bg-black hover:bg-gray-800 text-white"
            disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Transfering..." : "Transfer"}
            </Button>
            </form>
            </Form>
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
