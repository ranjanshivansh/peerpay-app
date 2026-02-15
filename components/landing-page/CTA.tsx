import Link from "next/link";
import { Button } from "../ui/button";

export default function CTA() {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center animate-popIn delay-200">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-5">
          Ready to get started?
        </h2>
        <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8">
          Join PeerPay today and experience seamless money transfers
        </p>
        <Link href='sigin'>
        <Button variant="destructive" size="lg" className="animate-popIn delay-400 cursor-pointer">
          Create Your Account
        </Button>
        </Link>
      </div>
    </section>
  );
}
