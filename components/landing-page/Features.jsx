import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

export default function Features() {
  const features = [
    {
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      bgColor: "bg-blue-100",
      title: "Secure Login",
      description: "Protected by NextAuth with OAuth authentication. Your data stays safe with industry-standard security.",
      delay: "delay-50"
    },
    {
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      bgColor: "bg-green-100",
      title: "Instant Transfers",
      description: "Send money to anyone in seconds. Atomic database transactions ensure every transfer is accurate.",
      delay: "delay-50"
    },
    {
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      bgColor: "bg-purple-100",
      title: "Transaction History",
      description: "Track every payment with detailed transaction records. View your complete financial activity anytime.",
      delay: "delay-50"
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 animate-fadeIn">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
            Simple, secure, reliable
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Everything you need for peer-to-peer payments
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className={`animate-popIn ${feature.delay} hover:scale-105 cursor-pointer ${index === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <CardHeader>
                <div className={`w-10 h-10 sm:w-12 sm:h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-2 hover:rotate-12 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
