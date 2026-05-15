import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Stethoscope, 
  Smile, 
  Scissors, 
  Zap, 
  Shield,
  ArrowUpRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const services = [
  {
    icon: Search,
    title: "Consultation dentaire",
    description: "Analyse complète de votre situation bucco-dentaire pour identifier l'origine de vos douleurs.",
    tags: ["douleurs", "caries"],
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600"
  },
  {
    icon: Zap,
    title: "Implants dentaires",
    description: "Solution moderne et durable pour remplacer une dent manquante avec une stabilité maximale.",
    tags: ["stabilité", "durable"],
    bgColor: "bg-teal-50",
    iconColor: "text-teal-600"
  },
  {
    icon: Stethoscope,
    title: "Soins dentaires",
    description: "Traitement des caries et préservation de vos dents naturelles avec des techniques sans douleur.",
    tags: ["caries", "prévention"],
    bgColor: "bg-primary-teal/10",
    iconColor: "text-primary-teal"
  },
  {
    icon: Smile,
    title: "Prothèses dentaires",
    description: "Remplacement esthétique pour retrouver une mastication parfaite et un sourire éclatant.",
    tags: ["fixes", "amovibles"],
    bgColor: "bg-indigo-50",
    iconColor: "text-indigo-600"
  },
  {
    icon: Scissors,
    title: "Chirurgie dentaire",
    description: "Interventions spécialisées pour les extractions complexes et la préparation aux implants.",
    tags: ["extraction", "chirurgie"],
    bgColor: "bg-slate-100",
    iconColor: "text-slate-800"
  },
  {
    icon: Shield,
    title: "Parodontologie",
    description: "Protection et soin de vos gencives pour éviter le déchaussement et la perte des dents.",
    tags: ["gencives", "santé"],
    bgColor: "bg-rose-50",
    iconColor: "text-rose-600"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center md:text-left mb-16">
          <Badge variant="outline" className="border-primary-teal text-primary-teal mb-4 px-4 py-1 font-bold">
            Expertise & Spécialités
          </Badge>
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary-dark mb-4">
            Des soins complets pour un <span className="text-gradient">sourire sain</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl leading-relaxed">
            Une technologie de pointe associée à une approche humaine pour traiter chaque patient selon ses besoins spécifiques à Ngaoundéré.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex"
            >
              <Card className="group relative overflow-hidden w-full border-none bg-slate-50 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl">
                <CardContent className="p-10 flex flex-col h-full">
                  <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110 duration-500",
                    service.bgColor
                  )}>
                    <service.icon className={cn("w-7 h-7", service.iconColor)} />
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-2xl font-black text-primary-dark mb-4 group-hover:text-primary-teal transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed mb-8">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag, tIndex) => (
                        <span 
                          key={tIndex} 
                          className="text-[10px] uppercase tracking-widest font-black px-3 py-1.5 rounded-lg bg-white text-slate-400 shadow-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a 
                      href={`https://wa.me/237674139413?text=${encodeURIComponent(`Bonjour SAN’S DENTAL, je souhaiterais obtenir des informations concernant votre service de : ${service.title}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-primary-dark text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-4 group-hover:translate-x-0"
                    >
                      <ArrowUpRight className="w-6 h-6" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

