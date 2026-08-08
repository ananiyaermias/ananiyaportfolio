import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import emailjs from '@emailjs/browser';
import { useState, useEffect } from "react";
import { SectionAtmosphere } from "@/components/SectionAtmosphere";

const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  subject: z.string().trim().min(1, "Subject is required").max(200, "Subject must be less than 200 characters"),
  message: z.string().trim().min(1, "Message is required").max(2000, "Message must be less than 2000 characters"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

// Obfuscated contact info to prevent bot harvesting
const getEmail = () => {
  const parts = ['ananiyaermias7', 'gmail', 'com'];
  return `${parts[0]}@${parts[1]}.${parts[2]}`;
};

const getPhone = () => {
  const parts = ['+251', '949', '709', '118'];
  return parts.join('');
};

const contactInfo = [{
  icon: Mail,
  label: "Email",
  value: getEmail(),
  href: `https://mail.google.com/mail/?view=cm&fs=1&to=${getEmail()}`
}, {
  icon: Phone,
  label: "Phone",
  value: getPhone(),
  href: `tel:${getPhone()}`
}, {
  icon: MapPin,
  label: "Location",
  value: "Addis Ababa, Ethiopia",
  href: "#"
}];
export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const handleSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      // EmailJS configuration
      const serviceId = 'service_ehf333o';
      const templateId = 'template_1kcar0n';
      const publicKey = 'z9U5DwdRoZAGsLMGy';
      
      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        subject: data.subject,
        message: data.message,
        to_email: getEmail(),
      };

      await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey
      );
      
      toast.success("Message sent successfully! I'll get back to you soon.");
      form.reset();
    } catch (error) {
      console.error('Email sending failed:', error);
      toast.error(`Failed to send message. Please try emailing me directly at ${getEmail()}`);
    } finally {
      setIsSubmitting(false);
    }
  };
  return <section id="contact" className="relative min-h-screen flex items-center justify-center px-6 py-20 bg-black overflow-hidden">
      <SectionAtmosphere position="center" intensity="medium" bottomFade />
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
            <span className="text-xs uppercase tracking-[0.4em] text-primary font-medium">Let's Talk</span>
            <span className="h-px w-10 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-6xl font-light mb-6 text-white tracking-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Get In <span className="italic bg-gradient-primary bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Have a project in mind or want to collaborate? 
            I'd love to hear from you. Let's create something amazing together!
          </p>
          
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => <motion.a key={index} href={info.href} initial={{
            opacity: 0,
            x: -50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} whileHover={{
            scale: 1.05
          }} className="block">
                <Card className="bg-gradient-card backdrop-blur-sm border-border/50 p-6 hover:shadow-glow transition-all duration-300 group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow group-hover:shadow-glow-purple transition-all">
                      <info.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="font-medium group-hover:text-primary transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.a>)}
          </div>

          {/* Contact Form */}
          <motion.div initial={{
          opacity: 0,
          y: 50
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="lg:col-span-2">
            <Card className="bg-gradient-card backdrop-blur-sm border-border/50 p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your name" className="bg-background/50 border-border/50 focus:border-primary" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="your.email@example.com" className="bg-background/50 border-border/50 focus:border-primary" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <FormControl>
                          <Input placeholder="What's this about?" className="bg-background/50 border-border/50 focus:border-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Tell me about your project..." rows={6} className="bg-background/50 border-border/50 focus:border-primary resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    size="lg" 
                    disabled={isSubmitting}
                    className="w-full bg-gradient-primary text-primary-foreground shadow-glow hover:shadow-glow-purple transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>;
};