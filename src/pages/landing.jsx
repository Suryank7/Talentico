import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import companies from "../data/companies.json";
import faqs from "../data/faq.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

const LandingPage = () => {
  const { user } = useUser();
  return (
    <main className="flex flex-col gap-10 sm:gap-20 py-10 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6">
      
      {/* Hero Section */}
      <section className="text-center relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full -z-10 animate-pulse" />
        
        <h1 className="flex flex-col items-center justify-center font-heading font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight py-4 mb-4">
          <span className="text-foreground">Your Dream Career</span>
          <span className="flex items-center gap-2 sm:gap-4 mt-2">
            Starts with
            <img
              src="/logo.png"
              className="h-12 sm:h-20 lg:h-24 object-contain"
              alt="Talentico Logo"
            />
          </span>
        </h1>
        <p className="text-muted-foreground sm:mt-4 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed">
          The most trustworthy platform to explore top job openings or connect with exceptional talent. 
          Professional, fast, and secure.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mt-12">
          {/* Show Find Jobs only if NOT a recruiter */}
          {user?.unsafeMetadata?.role !== "recruiter" && (
            <Link to="/jobs">
              <Button variant="default" size="xl" className="h-14 px-8 text-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all">
                Find Jobs
              </Button>
            </Link>
          )}
          {/* Show Post a Job only if NOT a candidate */}
          {user?.unsafeMetadata?.role !== "candidate" && (
            <Link to="/post-job">
              <Button variant="destructive" size="xl" className="h-14 px-8 text-lg shadow-lg shadow-red-500/20 hover:shadow-red-500/40 transition-all">
                Post a Job
              </Button>
            </Link>
          )}
        </div>
        
        {/* Secondary Actions */}
        {/* Show these only if NOT a recruiter */}
        {user?.unsafeMetadata?.role !== "recruiter" && (
          <div className="flex flex-wrap gap-4 justify-center mt-6">
             <Link to="/analyze-resume">
              <Button variant="outline" size="lg" className="glass-card hover:bg-white/10 border-white/10 text-foreground">
                Analyze Resume
              </Button>
            </Link>
             <Link to="/coding-practice">
              <Button variant="outline" size="lg" className="glass-card hover:bg-white/10 border-white/10 text-foreground">
                Coding Practice
              </Button>
            </Link>
          </div>
        )}
      </section>

      {/* Trust Signals */}
      <section className="py-10">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8">TRUSTED BY TOP INNOVATIVE TEAMS</p>
        <Carousel
          plugins={[Autoplay({ delay: 2000 })]}
          className="w-full"
        >
          <CarouselContent className="flex gap-5 sm:gap-20 items-center">
            {companies.map(({ name, id, path }) => (
              <CarouselItem key={id} className="basis-1/3 lg:basis-1/6">
                <div className="h-12 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                  <img src={path} alt={name} className="h-full object-contain" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      {/* Information Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="glass-card border-l-4 border-l-blue-500">
          <CardHeader>
            <CardTitle className="font-bold text-2xl text-blue-400">For Job Seekers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Search and apply for jobs that match your skills, track your applications in real-time.
            </p>
            <p>
              Discover personalized job opportunities, build your profile, and apply effortlessly.
            </p>
            <p>
              Browse verified listings, save your favorites, and stay informed every step of the way.
            </p>
          </CardContent>
        </Card>
        
        <Card className="glass-card border-l-4 border-l-red-500">
          <CardHeader>
            <CardTitle className="font-bold text-2xl text-red-500">For Employers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Post job openings, manage applications effortlessly, and connect with top talent.
            </p>
            <p>
              Find skilled candidates faster — review applications and shortlist potential hires.
            </p>
            <p>
              Simplify recruitment — post, track, and hire the best talent without the hassle.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto w-full">
        <h2 className="text-4xl font-bold text-center mb-10 font-heading">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index + 1}`} className="glass-card border-none rounded-lg px-4">
              <AccordionTrigger className="hover:no-underline text-lg font-medium py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </main>
  );
};

export default LandingPage;
