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

const LandingPage = () => {
  return (
    <main className="flex flex-col gap-10 sm:gap-20 py-10 sm:py-20">
      <section className="text-center ">
        <h1 className="flex flex-col items-center justify-center gradient-title font-extrabold text-4xl sm:text-6xl lg:text-8xl tracking-tighter py-4">
          Your Dream Career Starts
          <span className="flex items-center gap-2 sm:gap-6">
            with
            <img
              src="/logo.png"
              className="h-14 sm:h-24 lg:h-32"
              alt="Hirrd Logo"
            />
          </span>
        </h1>
        <p className="text-gray-300 sm:mt-4 text-xs sm:text-xl">
          Explore top job openings or connect with exceptional talent.
        </p>
      </section>
      <div className="flex gap-6 justify-center">
        {/* NEW ANALYZE BUTTON (Left Side) */}
       <Link to="/analyze-resume">
          <Button variant="secondary" size="xl">
            Analyze Resume
          </Button>
        </Link>

        <Link to={"/jobs"}>
          <Button variant="blue" size="xl">
            Find Jobs
          </Button>
        </Link>

        <Link to={"/post-job"}>
          <Button variant="destructive" size="xl">
            Post a Job
          </Button>
        </Link>

         <Link to="/coding-practice">
          <Button variant="secondary" size="xl">
            Coding Practice
          </Button>
        </Link>
      </div>

      <Carousel
        plugins={[
          Autoplay({
            delay: 2000,
          }),
        ]}
        className="w-full py-10"
      >
        <CarouselContent className="flex gap-5 sm:gap-20 items-center">
          {companies.map(({ name, id, path }) => (
            <CarouselItem key={id} className="basis-1/3 lg:basis-1/6 ">
              <img
                src={path}
                alt={name}
                className="h-9 sm:h-14 object-contain"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* <div className="relative w-full">
        <img
          src="/banner.jpeg"
          alt="Banner"
          className="w-full h-[620px] object-cover rounded-2xl brightness-95 contrast-110 saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/40 rounded-2xl"></div>
      </div> */}

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="font-bold">For Job Seekers</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Search and apply for jobs that match your skills, track your
              applications in real-time, and connect with top employers — all in
              one place.
            </p>
            <p>
              <br />
              Discover personalized job opportunities, build your profile, apply
              effortlessly, and stay updated on your application status with
              ease.
            </p>
            <br />
            Simplify your job hunt — browse verified listings, save your
            favorites, and stay informed every step of the way.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-bold">For Employers</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Post job openings, manage applications effortlessly, and connect
              with top talent — all from one powerful dashboard.
            </p>
            <br />
            <p>
              Find skilled candidates faster — review applications, shortlist
              potential hires, and streamline your hiring process with ease.
            </p>
            <br />
            <p>
              Simplify recruitment — post, track, and hire the best talent
              without the hassle.
            </p>
          </CardContent>
        </Card>
      </section>

      <div className="w-full text-center">
        <h2 className="text-4xl font-bold">Frequently Asked Questions</h2>
      </div>
      <Accordion type="single" className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index + 1}`}
            onMouseEnter={(e) => {
              if (e.currentTarget._closeTimer) {
                clearTimeout(e.currentTarget._closeTimer);
                e.currentTarget._closeTimer = null;
              }
              const trigger = e.currentTarget.querySelector("button");
              if (trigger && trigger.getAttribute("data-state") !== "open") {
                trigger.click();
              }
            }}
            onMouseLeave={(e) => {
              const trigger = e.currentTarget.querySelector("button");
              if (trigger && trigger.getAttribute("data-state") === "open") {
                trigger.click();
              }
            }}
          >
            <AccordionTrigger className="hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </main>
  );
};

export default LandingPage;
