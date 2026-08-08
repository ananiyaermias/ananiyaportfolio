import { motion } from "framer-motion";
import { Code, Palette, Rocket, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionAtmosphere } from "@/components/SectionAtmosphere";
const features = [{
  icon: Code,
  title: "Clean Code",
  description: "Writing maintainable, scalable code following best practices"
}, {
  icon: Palette,
  title: "Creative Design",
  description: "Transforming ideas into stunning visual experiences"
}, {
  icon: Rocket,
  title: "Performance",
  description: "Optimizing for speed and seamless user experience"
}, {
  icon: Users,
  title: "Collaboration",
  description: "Working effectively with teams to deliver excellence"
}];
export const About = () => {
  return <section id="about" className="relative min-h-screen flex items-center justify-center px-6 py-20 bg-black overflow-hidden">
      <SectionAtmosphere position="left" intensity="medium" />
      <div className="relative max-w-7xl mx-auto w-full">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-primary" />
            <span className="text-xs uppercase tracking-[0.35em] text-primary">About Me</span>
            <span className="h-px w-10 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-6xl font-light mb-6 text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            The <span className="text-primary italic">Craftsman</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A passionate web developer specializing in creating immersive 3D experiences 
            and modern web applications. With expertise in cutting-edge technologies, 
            I bring ideas to life through code and creativity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 50
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: index * 0.1
        }}>
              <Card className="h-full bg-gradient-card backdrop-blur-sm border-border/50 p-6 hover:shadow-glow transition-all duration-300 group">
                <motion.div whileHover={{
              scale: 1.1,
              rotate: 5
            }} className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mb-4 shadow-glow">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </motion.div>
                
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            </motion.div>)}
        </div>

        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6,
        delay: 0.4
      }} className="mt-16 text-center">
          
        </motion.div>
      </div>
    </section>;
};