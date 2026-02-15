import { Badge } from "../ui/badge";

export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Create Account",
      description: "Sign up securely using OAuth. No credit card required to get started.",
      delay: "delay-300"
    },
    {
      number: "2",
      title: "Add Funds",
      description: "Connect your wallet and start sending money to anyone instantly.",
      delay: "delay-400"
    },
    {
      number: "3",
      title: "Send & Receive",
      description: "Transfer funds to anyone with just an email. Track everything in real-time.",
      delay: "delay-500"
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 animate-fadeIn">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
            How it works
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Get started in three easy steps
          </p>
        </div>

        {/* Optional Illustration */}
        <div className="mb-10 sm:mb-12 md:mb-16 rounded-xl sm:rounded-2xl overflow-hidden animate-fadeIn delay-200 hover:scale-105 transition-transform duration-500">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=400&fit=crop" 
            alt="Dashboard workspace" 
            className="w-full h-48 sm:h-56 md:h-64 object-cover"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`text-center animate-popIn ${step.delay} hover:scale-105 transition-transform duration-300 ${index === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <Badge 
                variant="default" 
                className="bg-blue-500 w-12 h-12 sm:w-14 sm:h-14 rounded-full mx-auto mb-4 sm:mb-5 text-lg sm:text-xl font-bold hover:rotate-360 transition-all duration-500"
              >
                {step.number}
              </Badge>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
