import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Video, Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { SectionAtmosphere } from "@/components/SectionAtmosphere";
import burgerImage from "@/assets/lovable_burger.jpg";
import { FlyerViewer } from "@/components/FlyerViewer";

const projects = [
  {
    title: "3D Burger website with ad",
    description: "🍔 **Nafloniya Burger House: Where Flavor Meets Wow!** 🤯 Bite into the **legendary flavor** that has everyone talking! Nafloniya crafts burgers so juicy and fresh, they redefine your standards. Prepare for a truly **astonishing** burger experience that will have you planning your next visit before you've finished the first!",
    tags: [
      { name: "React", url: "https://github.com/facebook/react" },
      { name: "Three.js", url: "https://github.com/mrdoob/three.js" },
      { name: "WebGL", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API" },
      { name: "TypeScript", url: "https://github.com/microsoft/TypeScript" }
    ],
    gradient: "from-cyan-500 to-blue-500",
    background: burgerImage,
    liveUrl: "https://nafloniyaburger.lovable.app/?utm_source=lovable-editor",
    adUrl: "/videos/3d_burger_2_website.mp4",
    flyerImage: "/flyers/burger.jpg",
    flyerPdf: "/flyers/burger-flyer.pdf",
    flyerDescription: "A full-page dark-and-gold menu flyer for Nafloniya Burger, Bole, Addis Ababa. It opens on a hero shot of the signature burger with the tagline \"Taste the Legendary Flavor\" and a 4.9/5 gourmet fast-casual badge, then breaks down the stats — 8 signature burgers, 100% fresh locally sourced, 25 minutes flame to table. The premium menu grid lists all eight builds with ingredients and ETB pricing, followed by the craftsmanship pillars, the \"We don't serve food — we create memories\" statement, and order details with a scan-to-visit QR to the live site.",
  },
  {
    title: "3D Hotel website with ad",
    description: "Escape to Nafloniya, a hotel where stunning design blends perfectly with total peace and quiet. Step into our world of sleek, modern luxury and get service that's truly personal. It's a sanctuary where every tiny detail is set up to give you an amazing experience.",
    tags: [
      { name: "React", url: "https://github.com/facebook/react" },
      { name: "Three.js", url: "https://github.com/mrdoob/three.js" },
      { name: "WebGL", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API" },
      { name: "GSAP", url: "https://github.com/greensock/GSAP" }
    ],
    gradient: "from-amber-500 to-orange-500",
    background: "https://press.fourseasons.com/content/dam/fourseasons/images/web/TPE/TPE_001_aspect4x5.jpg/jcr:content/renditions/cq5dam.web.press.722.keepaspectratio.jpeg",
    liveUrl: "https://nafloniya-hotel.lovable.app/",
    adUrl: "/videos/nafloniya_hotel_2.mp4",
    flyerImage: "/flyers/hotel.jpg",
    flyerPdf: "/flyers/hotel-flyer.pdf",
    flyerDescription: "A luxury hospitality flyer for Nafloniya Hotel — \"Where Luxury Meets Ethiopian Heritage,\" rated 4.8/5 from 128 reviews. It showcases fine dining, the infinity pool and the wellness spa, an amenity icon row (concierge, Wi-Fi, breakfast buffet), a full dining and culinary gallery, and nine suites from Deluxe Double to Royal Penthouse with sizes, guest counts and per-night rates. It closes with a scan-to-book QR, reservation contacts, and instant confirmation, secured booking and price-match guarantees.",
  },
  {
    title: "3D Real estate website with ad",
    description: "🔑 **Nafloniya Real Estate: Defining the Future of Luxury.** 🌟 Unlock **astonishing** value with Nafloniya, the firm that doesn't just sell property—we curate **premier lifestyles**. Our expertise transforms investment visions into reality, delivering exclusive, meticulously designed homes and assets. Discover your next legendary address with the market's true visionaries.",
    tags: [
      { name: "Next.js", url: "https://github.com/vercel/next.js" },
      { name: "GSAP", url: "https://github.com/greensock/GSAP" },
      { name: "React Three Fiber", url: "https://github.com/pmndrs/react-three-fiber" },
      { name: "Tailwind", url: "https://github.com/tailwindlabs/tailwindcss" }
    ],
    gradient: "from-purple-500 to-pink-500",
    background: "https://res.cloudinary.com/sentral/image/upload/w_2400,h_1350,q_auto:eco,c_fill/f_auto/v1684782440/miro_hero_building_exterior_2000x1125.jpg",
    liveUrl: "https://nafloniya-realestate.lovable.app/",
    adUrl: "/videos/nafloniya_building.mp4",
    flyerImage: "/flyers/real-estate.jpg",
    flyerPdf: "/flyers/real-estate-flyer.pdf",
    flyerDescription: "A premium property flyer for Nafloniya Real Estate — \"Where Craftsmanship Meets Quiet Luxury.\" Headline figures set the trust: 9 prime sites, 120+ units delivered, 1.2B ETB managed, 12+ years of experience. It features three curated residences, a nine-site map across Addis Ababa (Bole, Lafto, Megenagna, Jemo, Saris, Ayat, Piassa and more) with starting prices, then an \"Elevate Your Living Experience\" commitment covering transparent verified ownership and guided investment consultation, plus booking details and a viewing CTA.",
  },
  {
    title: "3D Furniture website with ad",
    description: "Our furniture collection embodies dark, modern luxury, featuring bold geometric lines and rich, reflective materials that command attention. Every piece, from the plush, custom seating to the sleek architectural tables, is designed to transform your space into a stunning, interactive gallery of high-end sophistication.",
    tags: [
      { name: "React", url: "https://github.com/facebook/react" },
      { name: "Three.js", url: "https://github.com/mrdoob/three.js" },
      { name: "WebGL", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API" },
      { name: "TypeScript", url: "https://github.com/microsoft/TypeScript" }
    ],
    gradient: "from-green-500 to-teal-500",
    background: "https://nafloniya-furniture.lovable.app/assets/hero-sofa-DAvHGKXh.jpg",
    liveUrl: "https://nafloniya-furniture.lovable.app/",
    adUrl: "/videos/nafloniya_furniture_2.mp4",
    flyerImage: "/flyers/furniture.jpg",
    flyerPdf: "/flyers/furniture-flyer.pdf",
    flyerDescription: "An editorial flyer for Nafloniya Furniture — \"Where Architecture Meets Artistry,\" handcrafted in Addis Ababa and built to order. A light showroom hero leads into category strips (living, dining, kitchen, seating, bedroom), then a six-piece collection with materials and ETB pricing. The lower half covers what sets the brand apart — handcrafted artistry, lifetime frame warranty, white-glove delivery and bespoke customization — plus sustainability credentials and a scan-to-browse QR.",
  },
];

export const Projects = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [activeFlyer, setActiveFlyer] = useState<typeof projects[number] | null>(null);
  return (
    <section id="projects" className="relative min-h-screen flex items-center justify-center px-6 py-20 bg-black overflow-hidden">
      <SectionAtmosphere position="right" intensity="medium" />
      {/* Preload ad videos so playback starts instantly on click */}
      <div className="hidden">
        {projects.map((p) => p.adUrl && (
          <link key={p.adUrl} rel="preload" as="video" href={p.adUrl} />
        ))}
      </div>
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
            <span className="text-xs uppercase tracking-[0.4em] text-primary font-medium">Selected Work</span>
            <span className="h-px w-10 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-6xl font-light mb-6 text-white tracking-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Featured <span className="italic bg-gradient-primary bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A selection of my recent work showcasing expertise in 3D web development 
            and interactive experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full bg-gradient-card backdrop-blur-sm border-border/50 overflow-hidden group hover:shadow-glow transition-all duration-500 relative">
                {/* Background Image */}
                {project.background && (
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                    style={{ backgroundImage: `url(${project.background})` }}
                  />
                )}
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-8 space-y-4 relative z-10"
                >
                  {/* Gradient accent bar */}
                  <div className={`h-1 w-20 bg-gradient-to-r ${project.gradient} rounded-full group-hover:w-full transition-all duration-500`} />
                  
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <a
                        key={tag.name}
                        href={tag.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors cursor-pointer"
                      >
                        {tag.name}
                      </a>
                    ))}
                  </div>
                  
                  <div className="flex gap-4 pt-4">
                    {project.adUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="group/btn border-primary/30 hover:bg-primary/10"
                        onClick={() => setActiveVideo(project.adUrl!)}
                      >
                        <Video className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                        Website Ad
                      </Button>
                    )}
                    {project.flyerImage && (
                      <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="relative overflow-hidden group/tg border-primary/40 text-primary hover:text-primary-foreground hover:bg-primary/90 shadow-glow"
                          onClick={() => setActiveFlyer(project)}
                        >
                          <span className="absolute inset-0 -translate-x-full group-hover/tg:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                          <Send className="w-4 h-4 mr-2 group-hover/tg:translate-x-1 group-hover/tg:-translate-y-1 transition-transform" />
                          Flyers
                        </Button>
                      </motion.div>
                    )}
                    {project.liveUrl && (
                      <Button
                        size="sm"
                        className="group/btn bg-gradient-primary text-primary-foreground"
                        onClick={() => window.open(project.liveUrl, '_blank')}
                      >
                        <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                        Live Demo
                      </Button>
                    )}
                  </div>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!activeVideo} onOpenChange={(o) => !o && setActiveVideo(null)}>
        <DialogContent className="max-w-4xl p-0 bg-black border-primary/30 overflow-hidden">
          {activeVideo && (
            <video
              src={activeVideo}
              autoPlay
              controls
              playsInline
              preload="auto"
              className="w-full h-auto max-h-[80vh] bg-black"
            />
          )}
        </DialogContent>
      </Dialog>

      <FlyerViewer
        open={!!activeFlyer}
        onClose={() => setActiveFlyer(null)}
        title={activeFlyer?.title ?? ""}
        imageUrl={activeFlyer?.flyerImage ?? ""}
        pdfUrl={activeFlyer?.flyerPdf ?? ""}
        description={activeFlyer?.flyerDescription ?? ""}
      />
    </section>
  );
};
