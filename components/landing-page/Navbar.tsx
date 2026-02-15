import Link from "next/link";
import { Button } from "../ui/button";


export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 animate-fadeIn">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="">
            <Link href='/'>
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-500 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300">
            <span className="text-white font-bold text-base sm:text-lg">P</span>
          </div>
          <span className="text-lg sm:text-xl font-semibold text-gray-900">PeerPay</span>
          </Link>
        </div>
        </div>
        <div className="flex gap-2">
          <Link href='/signin'>
        <Button  size="sm" className="bg-blue-500 hover:bg-blue-700">Sign In</Button>
        </Link>
        <Link href="/signup">
        <Button size="sm" variant="destructive" className="hover:bg-red-700">Sign Up</Button>
        </Link>
        </div>
      </div>
    </nav>
  );
}
