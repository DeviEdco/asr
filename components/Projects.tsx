// @ts-nocheck

"use client";
import { Briefcase, Building, Calculator, Code, Globe, GraduationCap, PenTool, Scale, Users, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';

const project = [
  {
    id: 1,
    title: "NV Connect",
    description: "Digital Marketing Agency",
    url: "https://nvconnect.in/",
    category: "Social Platform",
    tech: ["Nextjs", "ShadCn", "Prisma"],
    color: "from-gray-900 to-black",
    size: "large",
    icon: <Users className="w-6 h-6" />,
  },
  {
    id: 2,
    title: "LexJudis Law Associates",
    description: "Professional legal services website offering comprehensive legal solutions and consultation.",
    url: "https://lexjudis.com/",
    category: "Legal Services",
    tech: ["Next.js", "Tailwind", "TypeScript", "ShadCn", "Prisma"],
    color: "from-slate-800 to-gray-900",
    size: "medium",
    icon: <Scale className="w-6 h-6" />,
  },
  {
    id: 3,
    title: "SarsTax",
    description: "Tax consulting and financial advisory services with expert guidance for businesses and individuals.",
    url: "https://sarstax.in/",
    category: "Finance & Tax",
    tech: ["Nextjs", "Framer", "ShadCn"],
    color: "from-gray-700 to-gray-800",
    size: "medium",
    icon: <Calculator className="w-6 h-6" />,
  },
  {
    id: 4,
    title: "Fifer",
    description: "Our vision is to lead the future of lifestyle innovation. We aim to set new standards in AI technology and design, creating products that seamlessly integrate into your life and elevate your experiences.",
    url: "https://fifer.in/",
    category: "Business Solutions",
    tech: ["Nextjs", "Framer", "ShadCn"],
    color: "from-gray-600 to-gray-700",
    size: "small",
    icon: <Briefcase className="w-6 h-6" />,
  },
  {
    id: 5,
    title: "Shriji Education",
    description: "Educational platform offering quality learning resources and academic support services.",
    url: "https://www.shrijiedu.com/",
    category: "Education",
    tech: ["Nextjs", "Framer", "ShadCn"],
    color: "from-slate-700 to-slate-800",
    size: "medium",
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    id: 6,
    title: "The Imperial Education",
    description: "Premium educational institution providing world-class learning experiences and career guidance.",
    url: "https://theimperialeducation.com/",
    category: "Education",
    tech: ["Nextjs", "Framer", "ShadCn"],
    color: "from-black to-gray-800",
    size: "large",
    icon: <Building className="w-6 h-6" />,
  },
  {
    id: 7,
    title: "IEDCO",
    description: "Industrial and economic development corporation fostering growth and innovation.",
    url: "https://iedco.in/",
    category: "Development Corp",
    tech: ["Nextjs", "Framer", "ShadCn", "Redis", "Graphql", "Prisma"],
    color: "from-gray-800 to-gray-900",
    size: "small",
    icon: <Building className="w-6 h-6" />,
  },
  {
    id: 8,
    title: "Dabasev",
    description: "Ev Charging Station providing reliable and efficient charging solutions for EVs.",
    url: "https://dabasev.in/",
    category: "Digital Solutions",
    tech: ["React", "Node.js", "MongoDB"],
    color: "from-slate-600 to-slate-700",
    size: "medium",
    icon: <Code className="w-6 h-6" />,
  },
  {
    id: 9,
    title: "Line Drafters",
    description: "Professional design and drafting services for architectural and engineering projects.",
    url: "https://linedrafters.com/",
    category: "Design Services",
    tech: ["Next.js", "Tailwind"],
    color: "from-gray-500 to-gray-600",
    size: "small",
    icon: <PenTool className="w-6 h-6" />,
  },
  {
    id: 10,
    title: "Taroverse",
    description: "Mystical platform offering tarot readings and spiritual guidance through modern technology.",
    url: "https://taroverse.me/",
    category: "Lifestyle",
    tech: ["Nextjs", "Framer", "Prisma"],
    color: "from-gray-900 to-black",
    size: "medium",
    icon: <Globe className="w-6 h-6" />,
  },
];

const ProjectCard = ({ 
  proj, 
  index, 
 
  setHoveredId, 
  isMobile = false 
}: {
  proj: {
    id: number;
    title: string;
    description: string;
    url: string;
    category: string;
    tech: string[];
    color: string;
    size: 'small' | 'medium' | 'large';
    icon: JSX.Element;
  };
  index: number;
  hoveredId: number | null;
  setHoveredId: (id: number | null) => void;
  isMobile?: boolean;
}) => {
  return (
    <Link
    target='_blank'
      href={proj.url}
      className={`
        group relative overflow-hidden rounded-2xl border 
       
        hover:border-gray-600 transition-all duration-500
        ${!isMobile && proj.size === 'large' ? 'md:col-span-2' : ''}
        ${!isMobile && proj.size === 'medium' ? 'lg:col-span-1' : ''}
        cursor-pointer transform hover:scale-[1.02]
        ${isMobile ? 'mx-2' : ''}
      `}
      onMouseEnter={() => setHoveredId(proj.id)}
      onMouseLeave={() => setHoveredId(null)}
      style={{
        animationDelay: `${index * 0.1}s`,
        animation: 'fadeInUp 0.6s ease-out forwards',
        opacity: 0,
        transform: 'translateY(30px)'
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative p-6 md:p-8 h-full flex flex-col min-h-[400px]">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors duration-300">
            <div className="text-white group-hover:scale-110 transition-transform duration-300">
              {proj.icon}
            </div>
          </div>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ExternalLink className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
          </div>
        </div>

        {/* Project Info */}
        <div className="flex-1">
          <div className="mb-3">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              {proj.category}
            </span>
          </div>
          
          <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
            {proj.title}
          </h3>
          
          <p className="text-gray-400 leading-relaxed mb-6 text-sm md:text-base line-clamp-3">
            {proj.description}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="mt-auto">
          <div className="flex flex-wrap gap-2">
            {proj.tech.map((tech, techIndex) => (
              <span
                key={techIndex}
                className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-gray-300 hover:bg-white/10 transition-colors duration-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Hover Overlay */}
        <div className={`
          absolute inset-0 bg-gradient-to-br from-white/5 to-transparent
          opacity-0 group-hover:opacity-100 transition-opacity duration-500
          pointer-events-none
        `}></div>
      </div>

      {/* Bottom Border Animation */}
      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-white to-gray-400 group-hover:w-full transition-all duration-500"></div>
    </Link>
  );
};

const Projects = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % project.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + project.length) % project.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="min-h-screen  text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <h2 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
             
              <span className="text-white">Projects</span>
            </h2>
            <div className="h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 animate-pulse"></div>
          </div>
         
        </div>

        {/* Projects Grid - Desktop */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.map((proj, index) => (
            <ProjectCard 
              key={proj.id} 
              proj={proj} 
              index={index} 
              hoveredId={hoveredId}
              setHoveredId={setHoveredId}
            />
          ))}
        </div>

        {/* Projects Carousel - Mobile */}
        <div className="md:hidden relative">
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {project.map((proj, index) => (
                <div key={proj.id} className="w-full flex-shrink-0">
                  <ProjectCard 
                    proj={proj} 
                    index={index} 
                    hoveredId={hoveredId}
                    setHoveredId={setHoveredId}
                    isMobile={true}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {project.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-white w-8' 
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default Projects;