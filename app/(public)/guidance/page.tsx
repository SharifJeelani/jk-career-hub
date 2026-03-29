import Link from 'next/link';
import { Headphones, MessageCircle, Phone, Video, Star, CheckCircle, ArrowRight, Zap, Shield, Users, Clock, Award } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Career Guidance & Consultation — JK Career Hub',
  description: 'Get expert career guidance for J&K government jobs, admissions, and entrance exams. Connect with our counselors today.',
};

export default function GuidancePage() {
  const plans = [
    {
      name: 'Free Guidance',
      price: 'FREE',
      description: 'Basic career direction',
      color: 'from-dark-700 to-dark-800',
      borderColor: 'border-dark-600',
      features: [
        { text: 'General career advice', included: true },
        { text: 'Job notification alerts', included: true },
        { text: 'Community WhatsApp group', included: true },
        { text: 'Personal counselor', included: false },
        { text: 'Application review', included: false },
        { text: 'Mock interview', included: false },
      ],
      cta: 'Join Free Group',
      ctaLink: 'https://wa.me/919876543210?text=Hi, I want to join the free guidance group',
      ctaStyle: 'btn-secondary',
    },
    {
      name: 'Premium Guidance',
      price: '₹499',
      period: '/session',
      description: 'Personalized career counseling',
      color: 'from-primary-600 to-primary-800',
      borderColor: 'border-primary-500/50',
      popular: true,
      features: [
        { text: 'Everything in Free', included: true },
        { text: 'Personal 1-on-1 counselor', included: true },
        { text: 'Application form review', included: true },
        { text: 'Eligibility check', included: true },
        { text: 'Strategy planning', included: true },
        { text: 'Priority WhatsApp support', included: true },
      ],
      cta: 'Book Session',
      ctaLink: 'https://wa.me/919876543210?text=Hi, I want to book a Premium Guidance session',
      ctaStyle: 'btn-primary',
    },
    {
      name: 'VIP Mentorship',
      price: '₹1,999',
      period: '/month',
      description: 'Complete career transformation',
      color: 'from-amber-600 to-amber-800',
      borderColor: 'border-amber-500/50',
      features: [
        { text: 'Everything in Premium', included: true },
        { text: 'Dedicated mentor assigned', included: true },
        { text: 'Unlimited consultations', included: true },
        { text: 'Mock interviews (3/month)', included: true },
        { text: 'Study material access', included: true },
        { text: 'Exam strategy & planning', included: true },
      ],
      cta: 'Get VIP Access',
      ctaLink: 'https://wa.me/919876543210?text=Hi, I want VIP Mentorship access',
      ctaStyle: 'btn-gold',
    },
  ];

  const steps = [
    { icon: MessageCircle, title: 'Tell Us Your Goal', desc: 'Share your career aspirations, qualifications, and target exams or jobs.' },
    { icon: Users, title: 'Get Matched', desc: 'We assign you a counselor who specializes in your area of interest.' },
    { icon: Award, title: 'Achieve Success', desc: 'Follow the personalized roadmap and crack your target exam or job.' },
  ];

  const faqs = [
    { q: 'Who are the counselors?', a: 'Our counselors are experienced professionals who have cleared various J&K government exams like JKSSB, JKPSC, and university entrance exams. They understand the local education ecosystem.' },
    { q: 'How does the session work?', a: 'Sessions are conducted via WhatsApp call or video call at your preferred time. You can also chat for quick queries. Premium users get priority response within 2 hours.' },
    { q: 'Can I get a refund?', a: 'Yes! If you are not satisfied after your first session, we offer a 100% refund. No questions asked.' },
    { q: 'Is the free guidance really free?', a: 'Absolutely! Join our WhatsApp community group where we share daily job updates, exam tips, and general career advice at no cost.' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-dark-950 to-amber-500/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl" />

        <div className="container-main relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-300 text-sm font-semibold mb-6 ring-1 ring-amber-500/20">
              <Zap className="h-4 w-4" /> Most Popular Feature
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              Get <span className="text-gradient">Expert Career</span>{' '}
              <span className="text-gradient-gold">Guidance</span>
            </h1>
            <p className="text-lg text-dark-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Confused about which exam to prepare for? Need help with applications? Our expert counselors from J&K will guide you step-by-step to achieve your career goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919876543210?text=Hi, I need career guidance"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-base py-4 px-8 animate-float"
              >
                <Headphones className="h-5 w-5" />
                Talk to a Counselor — Free
              </a>
              <a href="#plans" className="btn-secondary text-base py-4 px-8">
                View Plans <ArrowRight className="h-5 w-5" />
              </a>
            </div>
            <div className="flex items-center justify-center gap-6 mt-8 text-sm text-dark-400">
              <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-primary-400" /> 2,000+ Students Guided</span>
              <span className="flex items-center gap-1.5"><Star className="h-4 w-4 text-amber-400" /> 4.9/5 Rating</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-accent-400" /> Responds in 2 hrs</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container-main py-16">
        <h2 className="text-2xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <div key={i} className="text-center relative">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center mx-auto mb-4 ring-1 ring-primary-500/20">
                <step.icon className="h-7 w-7 text-primary-400" />
              </div>
              <div className="absolute top-8 left-[60%] w-[calc(100%-20px)] h-px bg-gradient-to-r from-primary-500/30 to-transparent hidden md:block last:hidden" />
              <span className="text-xs text-primary-400 font-bold tracking-wider">STEP {i + 1}</span>
              <h3 className="text-lg font-bold mt-1 mb-2">{step.title}</h3>
              <p className="text-sm text-dark-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Plans */}
      <section id="plans" className="container-main py-16">
        <h2 className="text-2xl font-bold text-center mb-3">Choose Your Plan</h2>
        <p className="text-dark-400 text-center mb-12 max-w-lg mx-auto">Select the guidance level that fits your needs. Upgrade anytime.</p>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div key={plan.name} className={`relative rounded-2xl border ${plan.borderColor} bg-dark-900/80 p-6 flex flex-col ${plan.popular ? 'ring-2 ring-primary-500/50 scale-[1.02]' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg, #6366f1, #7c3aed)' }}>
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-lg font-bold">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-3xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-sm text-dark-400">{plan.period}</span>}
              </div>
              <p className="text-sm text-dark-400 mt-1 mb-6">{plan.description}</p>
              <ul className="space-y-3 flex-1">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle className={`h-4 w-4 shrink-0 mt-0.5 ${f.included ? 'text-emerald-400' : 'text-dark-600'}`} />
                    <span className={f.included ? 'text-dark-200' : 'text-dark-600 line-through'}>{f.text}</span>
                  </li>
                ))}
              </ul>
              <a href={plan.ctaLink} target="_blank" rel="noopener noreferrer" className={`${plan.ctaStyle} mt-6 text-center justify-center w-full`}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container-main py-8">
        <div className="rounded-2xl p-8 text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 50%, #a855f7 100%)' }}>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
          <div className="relative z-10">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">Still Confused? Talk to Us Now!</h2>
            <p className="text-white/80 mb-6 max-w-lg mx-auto">Get a free 10-minute consultation call. No obligation, no pressure.</p>
            <a
              href="https://wa.me/919876543210?text=Hi, I need career guidance for J%26K exams"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold py-3.5 px-8 rounded-xl hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Us Now
            </a>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="container-main py-16">
        <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <details key={i} className="card-static group">
              <summary className="cursor-pointer list-none flex items-center justify-between p-5">
                <span className="text-sm font-semibold pr-4">{faq.q}</span>
                <ArrowRight className="h-4 w-4 text-dark-400 group-open:rotate-90 transition-transform shrink-0" />
              </summary>
              <p className="text-sm text-dark-400 px-5 pb-5 -mt-2">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}