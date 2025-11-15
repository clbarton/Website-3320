import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Film, 
  Theater, 
  Sparkles, 
  Users, 
  GraduationCap,
  Mail,
  Instagram,
  Linkedin,
  ArrowRight
} from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const services = [
    {
      icon: Film,
      title: "Film & TV Choreography",
      description: "Creating dynamic, memorable movement for screen that tells stories and captivates audiences worldwide."
    },
    {
      icon: Theater,
      title: "Theater Choreography",
      description: "Bringing theatrical productions to life with innovative choreography that enhances storytelling on stage."
    },
    {
      icon: Sparkles,
      title: "Dance Direction",
      description: "Guiding dancers and performers to deliver their best through creative direction and artistic vision."
    },
    {
      icon: Users,
      title: "Creative Producing",
      description: "End-to-end production management for dance projects, from concept through final execution."
    },
    {
      icon: GraduationCap,
      title: "Teaching & Workshops",
      description: "Sharing expertise through masterclasses, workshops, and educational programs for dancers of all levels."
    }
  ];

  const portfolio = [
    {
      title: "HBO's Peacemaker",
      description: "Created the viral opening title sequence that became a cultural phenomenon",
      category: "Film/TV",
      highlight: true
    },
    {
      title: "Commercial Choreography",
      description: "Innovative movement design for major brand campaigns",
      category: "Commercial"
    },
    {
      title: "Live Performances",
      description: "Direction and choreography for high-profile live events",
      category: "Live Events"
    },
    {
      title: "Music Videos",
      description: "Creative choreography bringing music to visual life",
      category: "Music Video"
    }
  ];

  const galleryImages = [
    {
      src: "/performance-group-6hXu6.png",
      alt: "Group performance choreography"
    },
    {
      src: "/workshop-teaching-h_l8C.png",
      alt: "Teaching workshop session"
    },
    {
      src: "/solo-performance-cF0YG.png",
      alt: "Solo performance moment"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-background to-background z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: "url('/hero-portrait-QIGzX.png')",
            filter: "brightness(0.4)"
          }}
        />
        
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white tracking-tight"
          >
            {siteConfig.name}
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl lg:text-3xl mb-8 text-purple-200 font-light"
          >
            {siteConfig.tagline}
          </motion.p>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button 
              size="lg" 
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg rounded-full"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 bg-white/60 rounded-full"
            />
          </div>
        </motion.div>
      </motion.section>

      <section className="py-24 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                About Charissa
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Charissa Barton is a renowned choreographer, director, and performing artist based in Los Angeles. 
                  Her innovative approach to movement and storytelling has made her one of the most sought-after 
                  choreographers in the entertainment industry.
                </p>
                <p>
                  Best known for creating the viral opening title sequence of HBO's <span className="text-purple-400 font-medium">Peacemaker</span>, 
                  Charissa has established herself as a visionary artist who seamlessly blends technical excellence 
                  with creative innovation.
                </p>
                <p>
                  As a performing artist, teacher, director, choreographer, and creative producer, 
                  she brings a multifaceted perspective to every project, ensuring that movement serves 
                  the story and captivates audiences worldwide.
                </p>
              </div>
            </div>
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="aspect-square rounded-lg overflow-hidden border border-purple-500/20"
              >
                <img 
                  src="/hero-portrait-QIGzX.png" 
                  alt="Charissa Barton"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-purple-600/10 rounded-lg -z-10" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-4 bg-purple-950/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Notable Work
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of projects that have captivated audiences and pushed creative boundaries
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {portfolio.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`h-full transition-all duration-300 hover:shadow-lg hover:border-purple-500/50 ${
                  project.highlight ? 'border-purple-500/30 bg-purple-950/10' : ''
                }`}>
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-bold text-foreground">
                        {project.title}
                      </h3>
                      {project.highlight && (
                        <Sparkles className="h-6 w-6 text-purple-400" />
                      )}
                    </div>
                    <p className="text-muted-foreground mb-4">
                      {project.description}
                    </p>
                    <span className="inline-block px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm">
                      {project.category}
                    </span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive choreography and creative direction services tailored to your vision
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full transition-all duration-300 hover:shadow-lg hover:border-purple-500/50 hover:-translate-y-1">
                  <CardContent className="p-8">
                    <service.icon className="h-12 w-12 text-purple-400 mb-4" />
                    <h3 className="text-xl font-bold mb-3 text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-purple-950/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Gallery
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Moments from performances, workshops, and creative sessions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="aspect-square rounded-lg overflow-hidden border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300"
              >
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-4 bg-background">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Get In Touch
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to bring your vision to life? Let's collaborate on your next project.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                      Name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      required
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your.email@example.com"
                      required
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project..."
                      rows={6}
                      required
                      className="w-full"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    size="lg"
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    Send Message
                  </Button>
                </form>

                <div className="mt-8 pt-8 border-t border-border">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Mail className="h-5 w-5" />
                      <a 
                        href={`mailto:${siteConfig.contact.email}`}
                        className="hover:text-purple-400 transition-colors"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                    <div className="flex space-x-4">
                      <a 
                        href="#" 
                        className="text-muted-foreground hover:text-purple-400 transition-colors"
                        aria-label="Instagram"
                      >
                        <Instagram className="h-6 w-6" />
                      </a>
                      <a 
                        href="#" 
                        className="text-muted-foreground hover:text-purple-400 transition-colors"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="h-6 w-6" />
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <footer className="py-12 px-4 bg-purple-950/10 border-t border-purple-500/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground mb-2">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            {siteConfig.contact.address}
          </p>
        </div>
      </footer>
    </div>
  );
}
