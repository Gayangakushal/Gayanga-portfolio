import React, { useEffect, useRef, useState } from "react";
import { Github, Monitor, Code2, Database, Globe } from "lucide-react";
import logo1 from "@/assets/Logo/logo2.png";
import logo2 from "@/assets/Logo/NovoNex - Copy (2).png";
import logo3 from "@/assets/Logo/MAIN LOGO.png";
import logo4 from "@/assets/Logo/හෙළිදරව්ව.png";
import logo5 from "@/assets/Logo/3.jpg";
import logo6 from "@/assets/Logo/pick_me.png";
import logo7 from "@/assets/Logo/falcon.png";
import image0 from "@/assets/Image_fx.png";
import image1 from "@/assets/Image_fx (1).png";
import image2 from "@/assets/Image_fx (2).png";
import image3 from "@/assets/Image_fx (3).png";
import image4 from "@/assets/Image_fx (4).png";
import image5 from "@/assets/Image_fx (5).png";



interface Project {
  title: string;
  description: string;
  image?: string; // optional — remove this entry from a project to hide its image
  technologies: string[];
  githubUrl: string;
  category: string;
  icon: React.ReactNode;
}

export default function Projects() {
  // helper to build initials for testimonial avatars (no brand logos)
  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((s) => s[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const projects: Project[] = [
    // NOTE: add or remove the "image" property for each project.
    {
      title: "YouTube Thumbnail Downloader V1",
      description: "A simple Chrome extension to download YouTube video thumbnails in various qualities with just one click.",
      image: image1, // use imported image variable so the component renders the actual image
      technologies: ["JavaScript", "Chrome APIs", "HTML5", "CSS3"],
      githubUrl: "https://github.com/Gayangakushal/Youtube-Thumbnail-Downloader-V1.git",
      category: "Frontend",
      icon: <Database className="w-5 h-5" />
    },
    {
      title: "Greenwave-payments",
      description: "A modern e-commerce platform with user authentication, product catalog, shopping cart, and secure payment integration built using React, TypeScript, and Bootstrap.",
      image: image0, // use imported image variable so the component renders the actual image
      technologies: ["TypeScript", "Css", "React", "Bootstrap"],
      githubUrl: "https://github.com/Gayangakushal/greenwave-payments.git",
      category: "Frontend",
      icon: <Globe className="w-5 h-5" />
    },
    {
      title: "Sirlanka-Explorers-Hub",
      description: "A travel website showcasing Sri Lanka’s top destinations with an interactive UI, responsive design, and smooth navigation built using React, TypeScript, and Bootstrap.", technologies: ["TypeScript", "Css", "React", "Bootstrap", "Tailwind CSS"],
      image: image2, // use imported image variable so the component renders the actual image
      githubUrl: "https://github.com/Gayangakushal/sirlanka-explorers-hub.git",
      category: "Frontend",
      icon: <Code2 className="w-5 h-5" />
    },
    {
      title: "Glassbot-Nova",
      description: "An AI-powered chatbot built with modern web technologies, enabling real-time conversations, smart responses, and a user-friendly interface for seamless interactions.",
      image: image3, // use imported image variable so the component renders the actual image
      technologies: ["TypeScript", "Css", "React", "Bootstrap", "Tailwind CSS"],
      githubUrl: "https://github.com/Gayangakushal/glassbot-nova.git",
      category: "Frontend",
      icon: <Monitor className="w-5 h-5" />
    },
    {
      title: "Tube-Scribe-Blog",
      description: "A simple blogging website for sharing articles and posts with a clean, responsive design built using React, TypeScript, and Tailwind CSS.",
      image: image4, // use imported image variable so the component renders the actual image
      technologies: ["TypeScript", "Css", "React", "Bootstrap", "Tailwind CSS"],
      githubUrl: "https://github.com/Gayangakushal/tube-scribe-blog.git",
      category: "Frontend",
      icon: <Monitor className="w-5 h-5" />
    },

    {
      title: "Youth-Club",
      description: "A community-focused website designed for youth clubs to share events, activities, and updates with an engaging, responsive interface built using React, TypeScript, and Tailwind CSS.",
      image: image5, // use imported image variable so the component renders the actual image
      technologies: ["TypeScript", "Css", "React", "Bootstrap", "Tailwind CSS"],
      githubUrl: "https://github.com/Gayangakushal/bopepod-youthhub.git",
      category: "Frontend",
      icon: <Monitor className="w-5 h-5" />
    }
  ];

  // FEATURED PROJECT SLIDER (auto-changing)
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [isFeaturedPaused, setIsFeaturedPaused] = useState(false);
  const featuredIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isFeaturedPaused) {
      featuredIntervalRef.current = window.setInterval(() => {
        setFeaturedIndex((prev) => (prev + 1) % projects.length);
      }, 4500);
    }
    return () => {
      if (featuredIntervalRef.current) window.clearInterval(featuredIntervalRef.current);
    };
  }, [isFeaturedPaused, projects.length]);

  // TESTIMONIALS (auto-rotating)
  const testimonials = [
    {
      name: "Michael Thompson",
      location: "NYC, USA",
      text:
        "Gayanga transformed our old website into a modern, fast, and responsive platform. His technical skills and clean development style made the whole project effortless. Highly recommended!”",
      // no avatar/quote icon — initials will be used instead
    },
    {
      name: "Emily Carter",
      location: "London, UK",
      text:
      "Gayanga’s design sense is next-level! He delivered clean, modern, and highly aesthetic graphics that matched our brand perfectly.",
      // no avatar/quote icon — initials will be used instead
    },
    {
      name: "Marco Ruiz",
      location: "Madrid, Spain",
      text:
      "Outstanding quality. Gayanga understood our vision instantly and turned it into beautiful graphic designs. Highly recommended",
      // no avatar/quote icon — initials will be used instead
    },
    {
      name: "Hassan Al-Fahim",
      location: "UAE",
      text:
      "Top-quality editing! Gayanga brought cinematic flow, smooth transitions, and professional visuals to our videos. Perfect for our brand.",
      // no avatar/quote icon — initials will be used instead
    },

    {
      name: "Erik Solberg",
      location: "Norway",
      text:
      "Well-structured, creative, and polished. Gayanga turned raw footage into a professional final product. Excellent video editor",
      // no avatar/quote icon — initials will be used instead
    },

    {
      name: "Riya Sharma",
      location: "India",
      text:
      "Our engagement doubled within weeks! Gayanga handled our pages with strategy, consistency, and top-quality content.",
      // no avatar/quote icon — initials will be used instead
    },

    {
      name: "Erik Solberg",
      location: "Norway",
      text:
      "He helped us build a strong online presence with creative posts and perfect branding. Highly reliable and skilled!",
      // no avatar/quote icon — initials will be used instead
    },
  ];
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  useEffect(() => {
    if (!isTestimonialPaused) {
      const t = setInterval(() => {
        setTestimonialIndex((i) => (i + 1) % testimonials.length);
      }, 5200);
      return () => clearInterval(t);
    }
  }, [isTestimonialPaused, testimonials.length]);

  // LOGO/BRAND IMAGES (show six at bottom of project section)
  const logos = [
    { src: logo1, alt: "Logo 1" },
    { src: logo2, alt: "Logo 2" },
    { src: logo3, alt: "Logo 3" },
    { src: logo4, alt: "Logo 4" },
    { src: logo5, alt: "Logo 5" },
    { src: logo7, alt: "Logo 7" },
    //
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Development Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of programming and web development projects that demonstrate my
            technical skills and problem-solving capabilities.
          </p>
        </div>

        {/* FEATURED PROJECT (Auto-changing slider) */}
        <div
          className="mb-10 rounded-2xl overflow-hidden relative glass-card p-6 flex flex-col md:flex-row items-center gap-6"
          onMouseEnter={() => setIsFeaturedPaused(true)}
          onMouseLeave={() => setIsFeaturedPaused(false)}
        >
          <div className="flex-1 w-full md:w-1/2">
            <div
              key={featuredIndex}
              className="relative h-56 md:h-72 rounded-xl overflow-hidden transition-all duration-700 transform"
              aria-live="polite"
            >
              {/* subtle fade + scale animation — show image only when provided, otherwise show a styled fallback */}
              {projects[featuredIndex].image ? (
                <img
                  src={projects[featuredIndex].image}
                  alt={projects[featuredIndex].title}
                  className="w-full h-full object-cover transition-opacity duration-700 opacity-100 group-hover:scale-105"
                  onError={(e) => { (e.target as HTMLImageElement).src = "/assets/img/placeholder-project.jpg"; }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-background/60 to-transparent">
                  <div className="text-center p-6">
                    <div className="mx-auto w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-4 shadow-inner">
                      <div className="text-accent">{projects[featuredIndex].icon}</div>
                    </div>
                    <h4 className="text-xl font-bold">{projects[featuredIndex].title}</h4>
                    <p className="text-sm text-muted-foreground mt-2">{projects[featuredIndex].category}</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
          </div>

          <div className="flex-1 w-full md:w-1/2">
            <div className="space-y-3">
              <span className="text-accent text-sm font-medium">{projects[featuredIndex].category}</span>
              <h3 className="text-2xl md:text-3xl font-bold">{projects[featuredIndex].title}</h3>
              <p className="text-muted-foreground">{projects[featuredIndex].description}</p>

              <div className="flex items-center gap-3 mt-4">
                <a href={projects[featuredIndex].githubUrl} className="btn-primary flex items-center gap-2">
                  <Github className="w-4 h-4" />
                  View Code
                </a>
                <button className="btn-secondary" onClick={() => setFeaturedIndex((i) => (i + 1) % projects.length)}>Explore Next</button>
              </div>

              {/* indicators */}
              <div className="flex items-center gap-2 mt-4">
                {projects.slice(0, 6).map((_, idx) => (
                  <button
                    key={idx}
                    aria-label={`Switch to project ${idx + 1}`}
                    onClick={() => setFeaturedIndex(idx)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === featuredIndex ? "bg-accent scale-110" : "bg-background-secondary/30"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="glass-card group overflow-hidden hover:scale-105 transition-all duration-500 hover:shadow-glow">
              <div className="p-6">
                {/* show card image only when provided; remove image property to hide */}
                {project.image && (
                  <div className="mb-4 rounded-lg overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                )}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-primary rounded-xl shadow-glow">
                      {project.icon}
                    </div>
                    <div>
                      <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-background-secondary/30 text-foreground text-xs rounded-full border border-accent/20 hover:border-accent/40 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-center">
                  <a
                    href={project.githubUrl}
                    className="btn-primary flex items-center gap-2 hover:shadow-glow transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CLIENT / PARTNER LOGOS */}
        <div className="mt-10">
          <div className="glass-card p-6 overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold">Trusted By / Clients</h4>
              <p className="text-sm text-muted-foreground">Recent collaborations & trusted partners</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 items-center mt-4">
              {logos.map((logo, i) => (
                <div key={i} className="flex items-center justify-center p-4 rounded-xl hover:scale-105 transition-transform duration-300 bg-background-secondary/30">
                  {/* consistent size: fixed width + height, keep aspect ratio */}
                  <img src={logo.src} alt={logo.alt} className="w-96 h-36 object-contain opacity-90" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials Section (auto-rotating, improved animation & pause on hover) */}
        <section
          className="py-12 px-0 mt-10"
          onMouseEnter={() => setIsTestimonialPaused(true)}
          onMouseLeave={() => setIsTestimonialPaused(false)}
        >
          <div className="container mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
              <div>
                <div className="heading">
                  <strong className="filltext">Testimonials</strong>
                  <h2 className="text-3xl md:text-4xl font-bold">Happy Clients TO <span className="text-accent">says</span></h2>
                </div>
              </div>
              <div>
                <div className="info-content text-muted-foreground">
                  <p>Working with this team was an exceptional experience. The service was fast, professional, and exceeded my expectations in every way.</p>
                </div>
              </div>
            </div>

            <div className="space-8" />

            <div className="relative">
              <div className="flex gap-6 overflow-hidden">
                {testimonials.map((t, idx) => (
                  <div
                    key={idx}
                    aria-hidden={idx !== testimonialIndex}
                    className={`min-w-full transition-transform duration-700 ease-in-out transform ${idx === testimonialIndex ? 'translate-x-0 opacity-100' : (idx < testimonialIndex ? '-translate-x-full opacity-0' : 'translate-x-full opacity-0')}`}
                    style={{ display: idx === testimonialIndex ? 'block' : 'none' }}
                  >
                    {/* card */}
                    <div className="glass-card p-8 mx-auto text-center max-w-3xl">
                      <div className="testimonial-img mb-4 w-24 h-24 rounded-full overflow-hidden bg-background-secondary/30 flex items-center justify-center mx-auto">
                        {/* initials placeholder instead of brand logo */}
                        <div className="w-full h-full flex items-center justify-center text-white font-semibold text-lg bg-gradient-primary">
                          {getInitials(t.name)}
                        </div>
                      </div>
                      <div className="testimonial-text">
                        {/* optional decorative quote — removed file-based quote image */}
                        <h4 className="text-base md:text-lg font-semibold leading-relaxed mb-2">{t.text}</h4>

                        <p className="text-xs text-muted-foreground">{t.name}, {t.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* small controls */}
              <div className="flex items-center justify-center gap-3 mt-6">
                <button onClick={() => setTestimonialIndex((s) => (s - 1 + testimonials.length) % testimonials.length)} className="btn-ghost p-2 rounded-md">‹</button>
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setTestimonialIndex(i)} className={`w-2 h-2 rounded-full ${i === testimonialIndex ? 'bg-accent' : 'bg-background-secondary/30'}`} />
                ))}
                <button onClick={() => setTestimonialIndex((s) => (s + 1) % testimonials.length)} className="btn-ghost p-2 rounded-md">›</button>
              </div>
            </div>
          </div>
        </section>


      </div>
    </section>
  );
}