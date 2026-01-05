'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import {
  Zap,
  Shield,
  BarChart3,
  Users,
  Clock,
  Sparkles,
  Check,
  ArrowRight,
  PlayCircle,
  Star,
} from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Cepat & Efisien',
      description: 'Proses data dengan kecepatan tinggi dan performa optimal untuk kebutuhan bisnis modern.',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Keamanan Terjamin',
      description: 'Enkripsi end-to-end dan compliance penuh dengan standar keamanan internasional.',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Analitik Real-time',
      description: 'Dashboard interaktif dengan insights mendalam untuk membuat keputusan data-driven.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Kolaborasi Tim',
      description: 'Bekerja bersama secara real-time dengan fitur kolaborasi yang powerful.',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Otomasi Cerdas',
      description: 'Hemat waktu dengan workflow otomatis yang dapat disesuaikan dengan kebutuhan.',
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI Integration',
      description: 'Manfaatkan kekuatan AI untuk meningkatkan produktivitas dan efisiensi.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Daftar Gratis',
      description: 'Buat akun Anda dalam hitungan detik tanpa kartu kredit.',
    },
    {
      number: '02',
      title: 'Setup Project',
      description: 'Konfigurasikan workspace dan undang tim Anda untuk berkolaborasi.',
    },
    {
      number: '03',
      title: 'Mulai Berkembang',
      description: 'Nikmati semua fitur premium dan kembangkan bisnis Anda lebih cepat.',
    },
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      price: 'Gratis',
      description: 'Sempurna untuk memulai dan eksplorasi',
      features: [
        'Hingga 5 projects',
        '100 GB storage',
        'Basic analytics',
        'Email support',
        'Mobile app access',
      ],
      cta: 'Mulai Gratis',
      popular: false,
    },
    {
      name: 'Pro',
      price: 'Rp 199.000',
      period: '/bulan',
      description: 'Untuk tim yang sedang berkembang',
      features: [
        'Unlimited projects',
        '1 TB storage',
        'Advanced analytics',
        'Priority support 24/7',
        'Custom integrations',
        'Advanced security',
        'Team collaboration',
      ],
      cta: 'Mulai Gratis',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Untuk organisasi besar',
      features: [
        'Everything in Pro',
        'Unlimited storage',
        'Dedicated success manager',
        'Custom SLA',
        'Advanced compliance',
        'SSO & SAML',
        'API access',
      ],
      cta: 'Hubungi Sales',
      popular: false,
    },
  ];

  const testimonials = [
    {
      name: 'Budi Santoso',
      role: 'CEO, TechStart Indonesia',
      content:
        'SaaSify benar-benar mengubah cara kami bekerja. Produktivitas tim meningkat 3x lipat dalam 2 bulan pertama!',
      rating: 5,
    },
    {
      name: 'Sarah Wijaya',
      role: 'Product Manager, Digital Corp',
      content:
        'Platform yang sangat intuitif dan powerful. Customer support mereka juga luar biasa responsif.',
      rating: 5,
    },
    {
      name: 'Ahmad Pratama',
      role: 'CTO, StartupHub',
      content:
        'Integrasi yang mudah, fitur yang lengkap, dan harga yang sangat kompetitif. Highly recommended!',
      rating: 5,
    },
  ];

  const faqs = [
    {
      question: 'Apakah ada uji coba gratis?',
      answer:
        'Ya! Anda dapat mencoba semua fitur Pro secara gratis selama 14 hari tanpa perlu memasukkan kartu kredit. Setelah periode trial berakhir, Anda dapat memilih paket yang sesuai dengan kebutuhan.',
    },
    {
      question: 'Bagaimana cara membatalkan langganan?',
      answer:
        'Anda dapat membatalkan langganan kapan saja dari dashboard pengaturan akun. Tidak ada biaya pembatalan dan Anda tetap dapat mengakses fitur hingga akhir periode billing.',
    },
    {
      question: 'Apakah data saya aman?',
      answer:
        'Keamanan adalah prioritas utama kami. Kami menggunakan enkripsi AES-256, backup otomatis setiap hari, dan compliance penuh dengan standar ISO 27001 dan SOC 2.',
    },
    {
      question: 'Apakah bisa custom sesuai kebutuhan bisnis?',
      answer:
        'Tentu! Paket Enterprise kami menawarkan kustomisasi penuh, termasuk custom features, dedicated support, dan integrasi khusus sesuai kebutuhan bisnis Anda.',
    },
    {
      question: 'Bagaimana sistem pembayaran?',
      answer:
        'Kami menerima berbagai metode pembayaran termasuk kartu kredit, transfer bank, dan e-wallet. Pembayaran diproses secara aman melalui payment gateway terenkripsi.',
    },
    {
      question: 'Apakah ada dukungan customer support?',
      answer:
        'Ya! Kami menyediakan email support untuk semua paket, dan priority support 24/7 untuk pengguna Pro dan Enterprise. Tim support kami siap membantu dalam Bahasa Indonesia.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-white -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                  Solusi SaaS Terpercaya
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Kembangkan Bisnis Anda dengan{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Platform Modern
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Platform SaaS all-in-one yang membantu tim Anda bekerja lebih cepat, lebih
                  efisien, dan lebih produktif. Mulai gratis hari ini.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white text-lg px-8">
                  Mulai Gratis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 text-lg px-8"
                >
                  <PlayCircle className="mr-2 w-5 h-5" />
                  Jadwalkan Demo
                </Button>
              </div>
              <div className="flex items-center space-x-8 text-sm text-gray-600">
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  Gratis 14 hari
                </div>
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  No credit card
                </div>
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  Cancel anytime
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80"
                  alt="Dashboard Preview"
                  className="rounded-2xl shadow-2xl"
                />
                <Card className="absolute -bottom-6 -left-6 w-64 bg-white shadow-xl">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <Check className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">+250% Growth</p>
                        <p className="text-sm text-gray-500">Last month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
              <div className="absolute -bottom-8 -left-8 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">
            Dipercaya oleh tim modern
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="w-32 h-16 bg-gray-200 rounded-lg flex items-center justify-center"
              >
                <span className="text-gray-400 font-semibold">Logo {i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">Fitur Unggulan</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Semua yang Anda Butuhkan dalam Satu Platform
            </h2>
            <p className="text-lg text-gray-600">
              Fitur lengkap yang dirancang untuk membantu bisnis Anda berkembang lebih cepat dan
              efisien
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 group"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-200">
              Cara Kerja
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Mulai dalam 3 Langkah Mudah
            </h2>
            <p className="text-lg text-gray-600">
              Proses onboarding yang cepat dan mudah untuk memulai dalam hitungan menit
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="border-2 border-gray-200 hover:border-purple-200 hover:shadow-xl transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="text-6xl font-bold text-transparent bg-gradient-to-br from-blue-600 to-purple-600 bg-clip-text mb-4">
                      {step.number}
                    </div>
                    <CardTitle className="text-2xl mb-2">{step.title}</CardTitle>
                    <CardDescription className="text-base">{step.description}</CardDescription>
                  </CardHeader>
                </Card>
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-gray-300 w-8 h-8" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 bg-green-100 text-green-700 hover:bg-green-200">Harga</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Pilih Paket yang Sesuai untuk Anda
            </h2>
            <p className="text-lg text-gray-600">
              Harga transparan dan fleksibel tanpa biaya tersembunyi
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative ${
                  plan.popular
                    ? 'border-4 border-blue-600 shadow-2xl scale-105'
                    : 'border-2 border-gray-200'
                } hover:shadow-xl transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-blue-600 text-white px-4 py-1">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-base">{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period && <span className="text-gray-600">{plan.period}</span>}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? 'bg-blue-600 hover:bg-blue-700'
                        : 'bg-gray-900 hover:bg-gray-800'
                    } text-white`}
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 bg-yellow-100 text-yellow-700 hover:bg-yellow-200">
              Testimoni
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Apa Kata Pengguna Kami
            </h2>
            <p className="text-lg text-gray-600">
              Ribuan tim telah meningkatkan produktivitas mereka dengan SaaSify
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 border-gray-200 hover:shadow-xl transition-all">
                <CardHeader>
                  <div className="flex space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardDescription className="text-base text-gray-700 leading-relaxed">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-200">FAQ</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-lg text-gray-600">
              Temukan jawaban untuk pertanyaan umum tentang platform kami
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-2 border-gray-200 rounded-lg px-6 hover:border-blue-200 transition-colors"
              >
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="cta" className="py-20 sm:py-24 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Siap Meningkatkan Produktivitas Tim Anda?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Bergabung dengan ribuan tim yang sudah merasakan manfaatnya. Mulai gratis hari ini,
            tanpa kartu kredit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Email Anda"
              className="bg-white border-0 h-12 text-lg"
            />
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white h-12 px-8">
              Mulai Gratis
            </Button>
          </div>
          <p className="text-sm text-blue-100 mt-4">
            Gratis 14 hari. No credit card required.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
