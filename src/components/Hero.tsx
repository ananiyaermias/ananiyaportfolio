import { motion } from "framer-motion";
import { ArrowDown, Instagram, Send, Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/profile-photo.png";
export const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <section id="hero" className="relative min-h-screen flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }} className="space-y-6 text-center lg:text-left">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.2
          }} className="inline-block">
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                Web Developer
              </span>
            </motion.div>

            <motion.h1 initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.3
          }} className="text-5xl md:text-7xl font-bold">
              <span className="bg-gradient-primary bg-clip-text text-transparent">Ananiya Ermias</span>
              <span className="block mt-2 text-2xl md:text-4xl font-light text-foreground">3D Web Developer &amp; Creative Designer</span>
            </motion.h1>


            <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4
          }} className="text-xl md:text-2xl text-muted-foreground">
              Crafting immersive web experiences in 3D
            </motion.p>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.5
          }} className="flex gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow hover:shadow-glow-purple transition-all duration-300" onClick={() => document.querySelector("#contact")?.scrollIntoView({
              behavior: "smooth"
            })}>
                Get In Touch
              </Button>
              <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10" onClick={() => document.querySelector("#projects")?.scrollIntoView({
              behavior: "smooth"
            })}>
                View Projects
              </Button>
            </motion.div>

            <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            delay: 0.6
          }} className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {[
                { Icon: Send, href: "https://t.me/Nafloniya", label: "Telegram", color: "hover:text-[#229ED9]" },
                { Icon: Instagram, href: "https://www.instagram.com/ananiermi", label: "Instagram", color: "hover:text-[#E1306C]" },
                { Icon: Linkedin, href: "https://www.linkedin.com/in/ananiya-ermias", label: "LinkedIn", color: "hover:text-[#0A66C2]" },
                { Icon: Mail, href: "https://mail.google.com/mail/?view=cm&fs=1&to=ananiyaermias7@gmail.com", label: "Email", color: "hover:text-primary" },
                { Icon: Phone, href: "tel:+251949709118", label: "Phone", color: "hover:text-emerald-400" },
              ].map(({ Icon, href, label, color }, index) => <motion.a key={index} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} whileHover={{
              scale: 1.2,
              rotate: 5
            }} whileTap={{
              scale: 0.9
            }} className={`w-12 h-12 rounded-full bg-card border border-border/50 flex items-center justify-center hover:border-primary/50 hover:shadow-glow transition-all ${color}`}>
                  <Icon className="w-5 h-5" />
                </motion.a>)}
            </motion.div>
          </motion.div>

          {/* Right side - 3D Avatar */}
          <motion.div initial={{
          opacity: 0,
          x: 50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }} className="relative">
            <motion.div animate={{
            y: [0, -20, 0]
          }} transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }} className="relative">
              <div className="absolute -inset-6 bg-gradient-primary opacity-30 blur-3xl rounded-full animate-pulse" />
              <div className="relative w-96 h-96 mx-auto rounded-full p-[6px] bg-gradient-primary shadow-glow">
                <div className="w-full h-full rounded-full p-[3px] bg-background">
                  <img src={profilePhoto} alt="Ananiya Ermias - Web Developer" className="w-full h-full rounded-full object-cover object-center" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      delay: 1
    }} onClick={scrollToAbout} aria-label="Scroll to about section" className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div animate={{
        y: [0, 10, 0]
      }} transition={{
        duration: 1.5,
        repeat: Infinity
      }}>
          <ArrowDown className="w-8 h-8 text-primary animate-glow" />
        </motion.div>
      </motion.button>
    </section>;
};