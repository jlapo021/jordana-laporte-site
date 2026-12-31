import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { 
  Compass,
  Mountain,
  TrendingUp,
  Sprout,
  HeartHandshake,
  Target,
  ArrowRight, 
  Calendar, 
  Briefcase, 
  MessageSquare,
  FileText,
  UserRound,
  Menu
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetContent,
  SheetClose,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

/**
 * Jordana Laporte Coaching - SEO Optimized Website
 * Style: Apple Minimalist (Professional, Neutral Colors, Modern Typography)
 */

export default function Home() {
  const bookingUrl = "https://koalendar.com/e/introductory-call-with-jordana";

  const navItems = [
    { href: "#about", label: "About Me" },
    { href: "#coaching", label: "Coaching" },
    { href: "#speaking", label: "Speaking" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];

  const NavLinks = ({ className = "", mobile = false }) => (
    <div className={className}>
      {navItems.map(({ href, label }) =>
        mobile ? (
          <SheetClose asChild key={href}>
            <a href={href} className="hover:text-slate-900 transition-colors">{label}</a>
          </SheetClose>
        ) : (
          <a key={href} href={href} className="hover:text-slate-900 transition-colors whitespace-nowrap">{label}</a>
        )
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-slate-200">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center">
            <Image 
              src="/images/jordana-laporte-logo.png"
              alt="Jordana Laporte – Coaching & Speaking"
              width={2172}
              height={724}
              className="h-auto w-[220px] sm:w-[280px] lg:w-[300px] xl:w-[340px] object-contain"
              priority
            />
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            <NavLinks className="flex items-center gap-6" />
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="default" className="bg-slate-900 text-white hover:bg-slate-800 rounded-full px-6">
                Book a Call
              </Button>
            </a>
          </div>

          {/* Mobile Nav */}
          <div className="lg:hidden flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetTitle className="text-left mb-8">Menu</SheetTitle>
                <div className="flex flex-col gap-6 mt-8">
                  <NavLinks className="flex flex-col gap-6 text-lg font-medium text-slate-600" mobile />
                  <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-4">
                    <Button className="w-full bg-slate-900 text-white hover:bg-slate-800 rounded-full h-12">
                      Book a Call
                    </Button>
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 opacity-40">
            <Image 
              src="/images/hero-bg.png" 
              alt="" 
              fill 
              className="object-cover brightness-[1.05] saturate-[1.1]"
              priority
            />
          </div>
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl">
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-8 leading-[1.1]">
                <span className="text-slate-500">Career &amp; Life Coach</span> in Toronto.
              </h1>
              <p className="text-2xl font-semibold text-slate-900 mb-5">Expand your possibilities. Define your own success.</p>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
                As a Career &amp; Life Coach, I partner with you to gain clarity, build confidence and create meaningful personal and professional growth. Whether you are navigating challenges, pursuing new goals or simply curious about what is possible, coaching can help you define success on your own terms.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800 rounded-full px-8 h-14 text-base">
                    Schedule an Introductory Call
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
                <a href="#coaching">
                  <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base border-slate-200 hover:bg-slate-50">
                    Explore Coaching Services
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="/images/main-photo.jpg" 
                  alt="Jordana Laporte - Toronto Career & Life Coach" 
                  fill 
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold">About Jordana Laporte</h2>
                  <Image 
                    src="/images/acc-logo.png" 
                    alt="Associate Certified Coach - International Coaching Federation" 
                    width={80} 
                    height={80} 
                    className="object-contain"
                  />
                </div>
                <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                  <p>
                    {"I am an Associate Certified Coach credentialed with the International Coaching Federation. I am passionate about partnering with you to explore what matters most, recognize your strengths and pursue meaningful personal and professional goals."}
                  </p>
                  <p>
                    {"By trade, I have been a compassionate employment and social justice lawyer, an empathetic career counsellor and a dedicated human resources professional and executive leader. My diverse experience brings a unique perspective to the coaching partnership, while recognizing that you are the expert in your own life."}
                  </p>
                  <p>
                    {"I have pivoted several times to craft my professional path and align it with my personal values. I believe growth is possible at every stage of life, whether you are navigating a change or simply looking to become more intentional about how you live and work."}
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6 mt-10">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 bg-white p-2 rounded-lg shadow-sm">
                      <Briefcase className="h-5 w-5 text-slate-700" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Former Lawyer</h4>
                      <p className="text-sm text-slate-500">Employment & Social Justice</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 bg-white p-2 rounded-lg shadow-sm">
                      <UserRound className="h-5 w-5 text-slate-700" />
                    </div>
                    <div>
                      <h4 className="font-semibold">HR Professional</h4>
                      <p className="text-sm text-slate-500">Employee Relations Specialist</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services/Coaching Section */}
        <section id="coaching" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-bold mb-6">Career &amp; Life Coaching</h2>
              <p className="text-2xl font-semibold text-slate-900 mb-6">Unlock your potential. Create success on your own terms.</p>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed mb-8">
                <p>{"Coaching isn't just about navigating change — it's about discovering what's possible."}</p>
                <p>Whether you are looking to advance your career, build confidence, overcome personal or professional challenges, strengthen relationships or create a more fulfilling life, coaching provides the space to explore what matters most to you.</p>
                <p>As your coach, I partner with you in a supportive, authentic and non-judgmental environment where you can explore new perspectives, challenge limiting beliefs, recognize your strengths and turn your aspirations into meaningful action.</p>
                <p>You do not need to be at a crossroads or have all the answers to benefit from coaching. Together, we will explore what success means to you and empower you to pursue it with clarity, confidence and purpose.</p>
              </div>
              <a 
                href="/documents/what-exactly-is-coaching.pdf" 
                target="_blank" 
                className="inline-flex items-center gap-2 text-slate-900 font-semibold hover:underline decoration-slate-300 underline-offset-4 transition-all"
              >
                <FileText className="h-5 w-5" />
                Download: What Exactly is Coaching? (PDF Guide)
              </a>
            </div>
            <h3 className="text-2xl font-bold text-center mb-3">Six areas of growth</h3>
            <p className="text-center text-slate-600 max-w-2xl mx-auto mb-8">These are just some of the possibilities we can explore together. You decide what matters most in your coaching journey.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Gain Clarity",
                  description: "Discover what truly matters to you, explore possibilities and make intentional decisions aligned with your values.",
                  icon: <Compass className="h-6 w-6" aria-hidden="true" />
                },
                {
                  title: "Build Confidence",
                  description: "Recognize your strengths, challenge self-doubt and develop greater trust in your abilities.",
                  icon: <Mountain className="h-6 w-6" aria-hidden="true" />
                },
                {
                  title: "Advance Your Career",
                  description: "Explore professional opportunities, develop your leadership capabilities and define success on your own terms.",
                  icon: <TrendingUp className="h-6 w-6" aria-hidden="true" />
                },
                {
                  title: "Cultivate Personal Growth",
                  description: "Develop greater self-awareness, break through limiting beliefs and build habits that support your aspirations.",
                  icon: <Sprout className="h-6 w-6" aria-hidden="true" />
                },
                {
                  title: "Create Balance & Fulfillment",
                  description: "Strengthen relationships, establish meaningful boundaries and create greater alignment between your personal and professional life.",
                  icon: <HeartHandshake className="h-6 w-6" aria-hidden="true" />
                },
                {
                  title: "Turn Aspirations into Action",
                  description: "Overcome obstacles, establish meaningful goals and create sustainable progress through intentional action and accountability.",
                  icon: <Target className="h-6 w-6" aria-hidden="true" />
                }
              ].map((service, i) => (
                <Card key={i} className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="pt-8">
                    <div className="mb-6 text-slate-900">{service.icon}</div>
                    <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                    <p className="text-slate-600 leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Speaking Engagements Section */}
        <section id="speaking" className="py-24 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold tracking-tight mb-4">Speaking Engagements</h2>
                <p className="text-2xl font-semibold text-slate-900 mb-6">Inspiring growth. Empowering possibilities.</p>
                <div className="space-y-5 text-lg text-slate-600 leading-relaxed">
                  <p>
                    I welcome opportunities to speak with organizations, community groups, professional networks and educational institutions about the skills and mindsets that help people thrive in their careers and lives.
                  </p>
                  <p>
                    Drawing on my experience as an executive leader, former employment and social justice lawyer, career counsellor and ICF-credentialed coach, I bring practical insights and authentic conversations to talks, interactive workshops and panel discussions.
                  </p>
                </div>
                <h3 className="text-xl font-bold mt-8 mb-4">Speaking topics</h3>
                <ul className="grid auto-rows-fr gap-3 sm:grid-cols-2 list-none mb-8">
                  {[
                    "Coaching skills and powerful conversations",
                    "Career growth and navigating transitions",
                    "Navigating the Canadian job market for newcomers",
                    "Building resilience and confidence",
                    "Leadership and personal development",
                    "Thriving in the Canadian workplace",
                  ].map(topic => (
                    <li className="flex min-h-[60px] sm:min-h-[76px] items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-center font-medium leading-snug text-slate-700" key={topic}>
                      {topic}
                    </li>
                  ))}
                </ul>
                <p className="text-slate-600 leading-relaxed mb-6">Each engagement can be tailored to your audience and goals. Let&apos;s explore how I can contribute to your next event.</p>
                <Button asChild size="lg" className="bg-slate-900 text-white hover:bg-slate-800 rounded-full px-8 h-14 text-base">
                  <a href={bookingUrl} target="_blank" rel="noopener noreferrer">Inquire About Speaking</a>
                </Button>
              </div>
              <div className="w-full max-w-[440px] mx-auto lg:ml-auto lg:mr-0">
                <Image
                  src="/images/jordana-speaking.webp"
                  alt="Jordana Laporte speaking to an audience at a lectern"
                  width={1049}
                  height={1500}
                  sizes="(max-width: 640px) calc(100vw - 48px), 440px"
                  className="w-full h-auto rounded-2xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 bg-slate-50">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-slate-600">Common questions about career and life coaching, personal growth and professional development.</p>
            </div>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>What is career and life coaching?</AccordionTrigger>
                <AccordionContent>
                  Career and life coaching is a collaborative partnership that helps you explore your goals, develop self-awareness, build confidence and identify meaningful actions in any area of your personal or professional life. You set the agenda.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>How can a life coach help with a career change?</AccordionTrigger>
                <AccordionContent>
                  Career transition coaching is one way we can work together. Whether you are changing careers, considering your next move, developing as a leader or growing in your current role, coaching can help you explore options and align your decisions with your values.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-growth">
                <AccordionTrigger>Do I need to be going through a major change to benefit from coaching?</AccordionTrigger>
                <AccordionContent>
                  Not at all. Coaching can support anyone who wants to grow, gain clarity, build confidence, make more intentional decisions or explore new possibilities. You can bring any personal or professional goal to the conversation.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Where do you offer coaching services?</AccordionTrigger>
                <AccordionContent>
                  While I offer in-person coaching sessions in Toronto, my coaching services are available to clients worldwide through virtual sessions.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>What should I expect from an introductory call?</AccordionTrigger>
                <AccordionContent>
                  The introductory call is a free 30-minute consultation where we discuss your goals or what you would like to explore, and whether my coaching approach is a good fit for you.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <h2 className="text-3xl font-bold mb-16 text-center">Success Stories from Coaching Clients</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <MessageSquare className="h-8 w-8 text-slate-400 mb-6" />
                <p className="text-lg italic mb-8 leading-relaxed text-slate-200">
                  {"\"I started my first coach session with a question on how to strategize for my next level in career and how to get there. By my third coaching session, I have been able to put together an extensive strategy and slowly but surely, I am steadily plowing into my next level of career opportunities. Thank you Jordana !!\""}
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-slate-700 flex items-center justify-center font-bold">SD</div>
                  <div>
                    <p className="font-semibold">Setor D.</p>
                    <p className="text-sm text-slate-400">Career Coaching Client</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <MessageSquare className="h-8 w-8 text-slate-400 mb-6" />
                <p className="text-lg italic mb-8 leading-relaxed text-slate-200">
                  {"\"I had a great experience working with Jordana. She took the time to listen and understand where I was at and where I wanted to go. She is really good at breaking down the complexity of the problem into more manageable steps which of course motivated me to stay on track. If you're looking for a coach, I definitely recommend working with Jordana.\""}
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-slate-700 flex items-center justify-center font-bold">DA</div>
                  <div>
                    <p className="font-semibold">Dana A.</p>
                    <p className="text-sm text-slate-400">Transition Coaching Client</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact/CTA Section */}
        <section id="contact" className="py-24">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-8">Ready to explore what is possible?</h2>
            <p className="text-xl text-slate-600 mb-12">
              {"Let's explore what matters most to you and take meaningful steps toward the career and life you want."}
            </p>
            <div className="inline-flex flex-col items-center gap-6">
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800 rounded-full px-12 h-16 text-lg">
                  Book Your Introductory Call
                </Button>
              </a>
              <p className="text-slate-400 flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Free 30-minute consultation
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center">
            <Image src="/images/jordana-laporte-logo.png" alt="Jordana Laporte – Coaching & Speaking" width={2172} height={724} className="h-auto w-[280px] max-w-full object-contain" />
          </div>
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-8 text-sm text-slate-500">
              <a href="https://www.linkedin.com/in/jordana-laporte/?originalSubdomain=ca" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors">LinkedIn</a>
              <Link href="/privacy" className="hover:text-slate-900 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-slate-900 transition-colors">Terms of Service</Link>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span>Photos by</span>
              <a href="https://marycarlaquintazzi.com/" target="_blank" rel="noopener noreferrer">
                <Image src="/images/photo-credit-logo.png" alt="Marycarla Quintazzi Studio" width={60} height={24} className="object-contain opacity-60 hover:opacity-100 transition-opacity" />
              </a>
            </div>
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} Jordana Laporte Coaching. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
