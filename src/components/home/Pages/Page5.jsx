import Card from "./Card";
import philmyyshitt from "./Images/philmyyshitt.jpg";
import elderly from "./Images/Elderly.png";
import uptodate from "./Images/uptodate.png";
import ecoEats from "./Images/Eco Eats.png";
import kuNotespedia from "./Images/KuNotespedia.jpg";
import jawaan from "./Images/Jawaan.png";
import securePass from "./Images/Pass.png";
import duotrack from "./Images/duotrack.jpg";
import { RevealOnScroll } from "../../utils/Reveal";
import { SectionHeader } from "../../utils/SectionHeader";
import { profile } from "../../../data/portfolio";
import { Github } from "lucide-react";

const featured = [
  {
    Title: "DuoTrack",
    tagline: "AI-powered productivity for long-distance couples",
    Img: duotrack,
    Stack: "MERN, Socket.io, Gemini AI, PWA",
    highlights: [
      "Real-time tracking over Socket.io with Gemini-powered insights for long-distance couples; 5 active pairs.",
      "Shared tasks, habits, streaks, focus time and expenses, installable as a PWA.",
    ],
    link: "https://duotrack.vercel.app",
  },
  {
    Title: "EarlyAid",
    tagline: "Elderly health monitoring system",
    badge: "Rank 1 of 700+ teams",
    Img: elderly,
    Stack: "MERN, Python, ESP32, IoT",
    highlights: [
      "ESP32 monitors pulse, SpO2 and body temperature, streams live readings to a MERN dashboard and sends automated alerts.",
      "1st of 700+ teams at Code Unnati 3.0 plus a ₹50,000 Govt. of Gujarat grant; ML fall detection cut emergency response time by 30%.",
    ],
    link: "https://earlyaidd.vercel.app/",
  },
  {
    Title: "philmyyshitt",
    tagline: "Your film diary · formerly CineVault",
    Img: philmyyshitt,
    Stack: "MongoDB, Express, React, Node.js",
    highlights: [
      "Recommendation engine and real-time messaging for tracking and discussing 1,000+ movie titles, with custom watch-lists.",
      "Track, rate and list Bollywood, South and world cinema, then share lists with a link.",
    ],
    link: "https://cine-vaultt.vercel.app/",
  },
  {
    Title: "UptoDate",
    tagline: "Semantic matchmaking dating app",
    badge: "IEEE Published",
    Img: uptodate,
    Stack: "React Native, ML, AWS",
    highlights: [
      "Matches users by compatibility using NLP semantic embeddings of their profiles.",
      "First-author paper at ICCCNT 2025 (IEEE), validated across 20+ colleges; ML models refined on 20,000+ profiles.",
    ],
    link: "https://upto-date.vercel.app/",
  },
];

const more = [
  {
    Title: "Eco Eats",
    Img: ecoEats,
    Stack: "MERN",
    link: "https://eco-eats-delta.vercel.app",
  },
  {
    Title: "KuNotespedia",
    Img: kuNotespedia,
    Stack: "HTML, CSS, JS, Bootstrap",
    link: "https://jaybhuptani10.github.io/KuNotespedia/index.html",
  },
  {
    Title: "Jawaan – Army HR Platform",
    Img: jawaan,
    Stack: "HTML, CSS, JS, Firebase",
    link: "https://jaybhuptani10.github.io/jawan/user.auth.html",
  },
  {
    Title: "SecurePass Generator",
    Img: securePass,
    Stack: "React",
    link: "https://pass-generator-eight.vercel.app",
  },
];

const Page5 = () => {
  return (
    <section className="w-full py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          index="04"
          eyebrow="Projects"
          title="Selected work"
          subtitle="Products I've designed, built and shipped: AI features, real-time apps, IoT and published research."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {featured.map((project, index) => (
            <RevealOnScroll key={project.Title} delay={(index % 2) * 0.1} className="h-full">
              <Card project={project} />
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={0.1}>
          <div className="mt-16">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-[0.2em]">
                More projects
              </h3>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 dark:text-gray-700 hover:text-blue-300 dark:hover:text-blue-700 transition-colors"
              >
                <Github size={16} className="text-current" /> All on GitHub
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {more.map((project) => (
                <Card key={project.Title} project={project} compact />
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Page5;
