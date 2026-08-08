import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Code2, CreditCard, Film, Megaphone } from "lucide-react";
import { SectionAtmosphere } from "@/components/SectionAtmosphere";

const services = [
  {
    icon: Code2,
    title: "Full-Stack Web Development",
    description:
      "End-to-end web applications — from immersive 3D frontends with React, Three.js, and GSAP to robust backends, auth, and databases. Production-ready, performant, and beautifully designed.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: CreditCard,
    title: "Business Card Design",
    description:
      "Premium, modern business card designs that match your brand. Clean typography, custom layouts, and print-ready files that make a lasting first impression.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Film,
    title: "Video Generation for Instagram & TikTok",
    description:
      "Scroll-stopping short-form videos crafted for Instagram Reels and TikTok. Cinematic 3D visuals, trending edits, and content built to drive engagement and reach.",
    gradient: "from-pink-500 to-purple-500",
  },
  {
    icon: Megaphone,
    title: "Flyers",
    description:
      "Full-page digital flyers that tell a brand's whole story — hero visuals, menus, suites or listings with real pricing, trust stats, contact details and a scan-to-visit QR code straight to the live site.",

    gradient: "from-green-500 to-teal-500",
  },
];

export const Services = () => {
  return (
    <section id="services" className="relative min-h-screen flex items-center justify-center px-6 py-20 bg-black overflow-hidden">
      <SectionAtmosphere position="right" />
      <div className="relative max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-primary" />
            <span className="text-xs uppercase tracking-[0.4em] text-primary font-medium">What I Do</span>
            <span className="h-px w-10 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-6xl font-light mb-6 text-white tracking-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Services I <span className="italic bg-gradient-primary bg-clip-text text-transparent">Offer</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            More than 3D websites — a complete creative & development package
            that makes your brand stand out everywhere it shows up.
          </p>

        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <Card className="h-full bg-gradient-card backdrop-blur-sm border-border/50 p-8 hover:shadow-glow transition-all duration-500 group">
                <div className={`h-1 w-20 bg-gradient-to-r ${service.gradient} rounded-full mb-6 group-hover:w-full transition-all duration-500`} />
                <div className="flex items-start gap-5">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
