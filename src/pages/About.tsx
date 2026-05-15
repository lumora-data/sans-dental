import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Shield, Heart, Clock, Award } from 'lucide-react';
import Conversion from '@/components/home/Conversion';
import aboutTeamImage from '/images/image-07.webp';
import aboutImplantImage from '/images/image-05.webp';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Header */}
      <section className="bg-slate-50 py-24 border-b border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-teal/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-4 relative z-10 text-center lg:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <Badge className="bg-teal-100 text-teal-800 border-none mb-6">À propos de nous</Badge>
            <h1 className="text-4xl md:text-6xl font-black text-primary-dark mb-8 leading-tight">
              L'excellence dentaire au cœur de <span className="text-gradient">Ngaoundéré</span>
            </h1>
            <p className="text-xl text-slate-600 font-medium leading-relaxed">
              SAN’S DENTAL est un cabinet dentaire moderne dédié à la santé bucco-dentaire, spécialisé dans les soins préventifs, les prothèses et l'implantologie.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
                <img 
                  src={aboutTeamImage} 
                  alt="Équipe SAN'S DENTAL"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-teal-50 rounded-full -z-0 blur-2xl" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary-dark">Notre Mission & Valeurs</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Notre mission est d’aider chaque patient à retrouver une meilleure santé bucco-dentaire, un sourire plus confortable et une prise en charge adaptée à ses besoins réels. 
              </p>
              <p className="text-slate-600 text-lg leading-relaxed">
                Le cabinet reçoit les patients pour les douleurs dentaires, les problèmes de gencives, les dents manquantes, les soins courants et les solutions de remplacement dentaire les plus avancées.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                {[
                  { icon: Shield, title: "Sécurité", text: "Protocoles d'hygiène rigoureux" },
                  { icon: Heart, title: "Empathie", text: "Accompagnement humain" },
                  { icon: Clock, title: "Réactivité", text: "Gestion des urgences" },
                  { icon: Award, title: "Qualité", text: "Matériaux certifiés" }
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center text-teal-600">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-dark whitespace-nowrap">{item.title}</h4>
                      <p className="text-xs text-slate-500">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Numbers Section */}
      <section className="py-24 bg-primary-dark text-white text-center">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { val: "2,500+", label: "Patients Soignés" },
              { val: "10+", label: "Ans d'Expertise" },
              { val: "100%", label: "Dédouement" },
              { val: "1", label: "Cabinet de Référence" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <p className="text-4xl md:text-5xl font-black text-primary-teal mb-2">{stat.val}</p>
                <p className="text-sm uppercase tracking-widest font-bold text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Area */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-50 rounded-[3rem] p-12 md:p-20 overflow-hidden relative"
          >
             <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
             <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                   <h2 className="text-3xl md:text-4xl font-extrabold text-primary-dark mb-6">Expertise en Implantologie</h2>
                   <p className="text-slate-600 text-lg leading-relaxed mb-8">
                     Le cabinet SAN'S DENTAL s'est forgé une solide réputation dans l'accompagnement des patients recherchant des solutions d'implants dentaires pour retrouver stabilité et esthétique durable.
                   </p>
                   <ul className="space-y-4">
                      {["Diagnostic 3D", "Pose d'implants mini-invasive", "Prothèses sur implants", "Suivi post-opératoire personnalisé"].map((txt, i) => (
                        <motion.li 
                          key={i} 
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + (i * 0.1) }}
                          className="flex items-center gap-3 font-bold text-slate-700"
                        >
                          <CheckCircle2 className="w-5 h-5 text-teal-600" />
                          {txt}
                        </motion.li>
                      ))}
                   </ul>
                </div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="rounded-2xl overflow-hidden shadow-2xl"
                >
                   <img 
                    src={aboutImplantImage} 
                    alt="Implants dentaires" 
                    className="w-full h-auto"
                   />
                </motion.div>
             </div>
          </motion.div>
        </div>
      </section>

      <Conversion />
    </div>
  );
}
