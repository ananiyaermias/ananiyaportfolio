import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ExternalLink } from "lucide-react";
import { SectionAtmosphere } from "@/components/SectionAtmosphere";

const skills = [
  { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "TypeScript", url: "https://github.com/microsoft/TypeScript" },
  { name: "React", url: "https://github.com/facebook/react" },
  { name: "Three.js", url: "https://github.com/mrdoob/three.js" },
  { name: "WebGL", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API" },
  { name: "GSAP", url: "https://github.com/greensock/GSAP" },
  { name: "Next.js", url: "https://github.com/vercel/next.js" },
  { name: "Tailwind", url: "https://github.com/tailwindlabs/tailwindcss" },
  { name: "React Three Fiber", url: "https://github.com/pmndrs/react-three-fiber" },
];

const websites = [
  {
    name: "3D Burger Website",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Three.js", "WebGL"],
    codeUrl: "https://github.com/AnaniyaErmworkscom/nafloniya-burger",
    liveUrl: "https://nafloniyaburger.lovable.app/",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    name: "3D Hotel Website",
    skills: ["HTML", "CSS", "JavaScript", "React", "Three.js", "WebGL", "GSAP"],
    codeUrl: "https://github.com/AnaniyaErmworkscom/nafloniya-hotel",
    liveUrl: "https://nafloniya-hotel.lovable.app/",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    name: "3D Real Estate Website",
    skills: ["HTML", "CSS", "JavaScript", "Next.js", "GSAP", "React Three Fiber", "Tailwind"],
    codeUrl: "https://github.com/AnaniyaErmworkscom/nafloniya-realestate",
    liveUrl: "https://nafloniya-realestate.lovable.app/",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "3D Furniture Website",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Three.js", "WebGL"],
    codeUrl: "https://github.com/AnaniyaErmworkscom/nafloniya-furniture",
    liveUrl: "https://nafloniya-furniture.lovable.app/",
    gradient: "from-green-500 to-teal-500",
  },
];

export const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSkillClick = (skillName: string) => {
    setSelectedSkill(skillName);
    setDialogOpen(true);
  };

  const matchingWebsites = websites.filter((w) =>
    selectedSkill ? w.skills.includes(selectedSkill) : false
  );

  return (
    <section id="skills" className="relative min-h-screen flex items-center justify-center px-6 py-20 bg-black overflow-hidden">
      <SectionAtmosphere position="left" />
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
            <span className="text-xs uppercase tracking-[0.4em] text-primary font-medium">Craft & Toolkit</span>
            <span className="h-px w-10 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-6xl font-light mb-6 text-white tracking-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Skills & <span className="italic bg-gradient-primary bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Core technologies for creating interactive 3D web experiences and video production.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-4 justify-center max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <span className="inline-block px-6 py-3 text-lg font-semibold rounded-full border bg-primary/10 text-primary border-primary/20 select-none">
                {skill.name}
              </span>

            </motion.div>
          ))}
        </div>

        {/* Website selector dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="bg-background/95 backdrop-blur-xl border-border/50 max-w-lg">
            <DialogHeader>
            <DialogTitle className="text-2xl bg-gradient-primary bg-clip-text text-transparent">
              {selectedSkill} — Choose a Website
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground mb-4">
            Select a website to view its <span className="text-primary font-semibold">source code</span> on GitHub — see exactly how <span className="text-primary font-semibold">{selectedSkill}</span> is used in that project.
          </p>
            <div className="space-y-3">
              {matchingWebsites.map((website) => (
                <button
                  key={website.name}
                  onClick={() => {
                    window.open(website.codeUrl, "_blank");
                    setDialogOpen(false);
                  }}
                  className="w-full text-left p-4 rounded-lg border border-border/50 bg-primary/5 hover:bg-primary/15 hover:border-primary/40 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                        {website.name}
                      </h4>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {website.skills.map((s) => (
                          <span
                            key={s}
                            className={`text-xs px-2 py-0.5 rounded-full border ${
                              s === selectedSkill
                                ? "bg-primary text-primary-foreground border-primary shadow-[0_0_8px_hsl(var(--primary)/0.4)]"
                                : "bg-primary/10 text-primary/70 border-primary/20"
                            }`}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* 3D Video Technology */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <Card className="bg-gradient-card backdrop-blur-sm border-border/50 p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Cinematic Product & Brand Reveal Videos
            </h3>
            <p className="text-muted-foreground">
              We craft short, high-impact <span className="text-primary font-semibold">product-reveal and brand-name reveal videos</span> engineered for TikTok and Instagram. Each 10–15 second cut is built with cinematic lighting, silky slow-motion, dramatic camera choreography, and a signature logo drop that lands the brand name at its most memorable moment. From the first frame the product breathes, the light dances, and the name arrives with authority — the kind of reveal that stops the scroll, earns the save, and gets shared. Every video is color-graded to a broadcast-ready standard, formatted vertically for reels and shorts, and delivered ready to publish.
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
