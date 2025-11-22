import { Bot, TrendingUp, Zap, Database, MessageSquare, BarChart } from 'lucide-react';

interface FeaturesProps {
  onBookCall: () => void;
}

const features = [
  {
    icon: Bot,
    title: 'AI Chat Agents',
    description: 'Intelligent conversational AI that understands context and delivers human-like interactions',
  },
  {
    icon: TrendingUp,
    title: 'Lead Generation',
    description: 'Automated lead capture and qualification that works around the clock',
  },
  {
    icon: Database,
    title: 'CRM Integration',
    description: 'Seamless integration with your existing CRM systems and workflows',
  },
  {
    icon: Zap,
    title: 'Instant Response',
    description: 'Real-time AI responses that keep your customers engaged and satisfied',
  },
  {
    icon: MessageSquare,
    title: 'Multi-Channel',
    description: 'Deploy across web, mobile, messaging apps, and social platforms',
  },
  {
    icon: BarChart,
    title: 'Analytics',
    description: 'Deep insights into customer behavior and conversation performance',
  },
];

export default function Features({ onBookCall }: FeaturesProps) {
  return (
    <section id="features" className="relative py-32 px-6">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to automate and scale your customer interactions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] hover:-translate-y-1"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/5 group-hover:to-cyan-500/5 rounded-2xl transition-all duration-300"></div>

              <div className="relative">
                <div className="w-12 h-12 mb-6 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-cyan-400" />
                </div>

                <h3 className="text-xl font-semibold mb-3 text-white">
                  {feature.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-32 text-center">
          <div className="relative p-12 bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-blue-500/10 animate-[shimmer_3s_ease-in-out_infinite]"></div>

            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Ready to transform your business?
              </h3>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                Schedule a consultation and discover how AI automation can revolutionize your operations
              </p>
              <button
                onClick={onBookCall}
                className="px-10 py-5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full font-semibold text-lg hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:scale-105 transition-all"
              >
                Get Started Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
