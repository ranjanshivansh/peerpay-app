"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import Footer from "@/components/common/Footer";
import { useState } from "react";
import { useDebounceValue } from 'usehooks-ts';
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";




// Zod validation schema
const signInSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(1, { message: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters" }),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export default function SignInPage() {
  const router=useRouter();
  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignInFormValues) => {
    try {
      const res=await signIn("credentials",{
        email:data.email,
        password:data.password,
        redirect:false,
      });

      if(res?.error){
        toast.error(res.error);
        return;
      }
      toast.success("Welcome Back!");
      router.push("/dashboard");
      // Add your authentication logic here
      // Example: await signIn(data.email, data.password);
    } catch (error) {
      console.error("Sign in error:", error);
    }
  };

  return (
    <>
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Brand - Animated Entry */}
        <div className="flex items-center justify-center mb-8 animate-fadeIn">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="text-2xl font-semibold text-gray-900">PeerPay</span>
          </div>
        </div>

        {/* Sign In Card - Animated Entry */}
        <Card className="border border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300 animate-slideUp">
          <CardHeader className="space-y-1 text-center pb-6">
            <CardTitle className="text-2xl font-bold text-gray-900">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-gray-600">
              Sign in to access your wallet
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                {/* Email Field */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="user@example.com"
                          className="h-12 transition-all duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Password Field */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center justify-between">
                        <FormLabel>Password</FormLabel>
                        <Link
                          href="/forgot-password"
                          className="text-sm text-blue-600 hover:text-blue-700 transition-colors hover:underline"
                        >
                          Forgot?
                        </Link>
                      </div>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="••••••••"
                          className="h-12 transition-all duration-200"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Sign In Button */}
                <Button
                  type="submit"
                  className="w-full h-12 text-base bg-blue-500 hover:bg-blue-600 hover:scale-[1.02] transition-all duration-200 mt-6 font-medium"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? "Signing In..." : "Sign In"}
                </Button>

                {/* Sign Up Link */}
                <div className="text-center text-sm text-gray-600 pt-4">
                  Don't have an account?{" "}
                  <Link
                    href="/signup"
                    className="text-blue-600 hover:text-blue-700 font-medium transition-colors hover:underline"
                  >
                    Sign Up
                  </Link>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Footer - Animated Entry */}
        <div className="mt-6 text-center text-xs text-gray-500 animate-fadeIn delay-200">
          By signing in, you agree to our{" "}
          <Link href="/terms" className="hover:text-gray-700 underline transition-colors">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="hover:text-gray-700 underline transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}
