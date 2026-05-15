import Hero from '@/components/home/Hero';
import Services from '@/components/home/Services';
import Conversion from '@/components/home/Conversion';
import FAQ from '@/components/home/FAQ';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, Clock, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import valueImage from '/images/image-06.webp';

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* Featured Numbers/Trust Micro-Strip */}
      <section className="bg-primary-dark py-12 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-white/10">
            {[
              { icon: Star, label: "Leader à Ngaoundéré", sub: "Expertise Chirurgicale" },
              { icon: ShieldCheck, label: "Sécurité Maximale", sub: "Hygiène Certifiée" },
              { icon: Clock, label: "Prise en charge Rapide", sub: "Urgences Prioritaires" },
              { icon: CheckCircle2, label: "Taux de satisfaction", sub: "98% de patients ravis" }
            ].map((i, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left px-6 first:pl-0"
              >
                <i.icon className="w-6 h-6 text-primary-teal mb-3" />
                <p className="text-white font-bold leading-tight">{i.label}</p>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-widest mt-1">{i.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Services />

      {/* Value Proposition Section - Split Layout */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
               <div className="rounded-[3rem] overflow-hidden shadow-2xl relative z-10 bg-slate-100 aspect-[4/5]">
                  <img 
                    src={valueImage} 
                    alt="Cabinet dentaire intérieur" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                  />
               </div>
               <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl z-20 border border-slate-100 hidden sm:block">
                  <p className="text-3xl font-black text-primary-dark">2,500+</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sourires restaurés</p>
               </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <Badge variant="outline" className="border-primary-teal text-primary-teal px-4 py-1 font-bold">Un cabinet au service de votre bien-être</Badge>
              <h2 className="text-3xl md:text-5xl font-black text-primary-dark leading-[1.1]">
                Des protocoles de soins <span className="text-gradient">modernes</span> et sans douleur.
              </h2>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                Parce que chaque sourire est unique, SAN’S DENTAL place l’humain au centre. Nous utilisons les dernières technologies pour garantir des soins précis, rapides et confortables.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Prise en charge 360°", desc: "De la prothèse à la parodontologie." },
                  { title: "Implantologie", desc: "Expertise en solutions fixes durables." },
                  { title: "Soins Sans Douleur", desc: "Techniques de pointe pour votre confort." },
                  { title: "Transparence", desc: "Devis clairs et explications détaillées." }
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="flex flex-col gap-2 p-4 rounded-2xl border border-slate-100 hover:border-primary-teal/20 hover:bg-teal-50/30 transition-all"
                  >
                    <h4 className="font-bold text-primary-dark">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="pt-6">
                <Button size="lg" className="bg-primary-dark hover:bg-slate-800 text-white rounded-xl h-14 px-8 font-bold" asChild>
                  <Link to="/a-propos">Découvrir le cabinet <ArrowRight className="ml-2 w-4 h-4" /></Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signs Section - Refined dark theme */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-primary-dark rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary-teal rounded-full blur-[120px] opacity-20" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
              <div className="lg:col-span-12 text-center max-w-3xl mx-auto mb-12">
                 <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                   Quand consulter <span className="text-primary-teal">votre dentiste</span> ?
                 </h2>
                 <p className="text-slate-400 text-lg">
                   Ne laissez pas une simple gêne devenir une complication majeure.
                 </p>
              </div>

              <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  "Douleur intense",
                  "Saignements de gencives",
                  "Dents qui bougent",
                  "Sensibilité chaud/froid",
                  "Besoin de prothèse",
                  "Mauvaise haleine persistante"
                ].map((sign, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-primary-teal/30 transition-all"
                  >
                    <AlertCircle className="w-6 h-6 text-primary-teal" />
                    <span className="font-bold text-white tracking-tight">{sign}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="lg:col-span-12 text-center pt-8">
                 <Button size="lg" className="bg-primary-teal hover:bg-teal-600 text-white h-14 px-10 rounded-xl font-bold shadow-xl shadow-primary-teal/20" asChild>
                    <a href="tel:674139413">Consultation Urgente</a>
                 </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <FAQ />

      {/* Testimonials Strip */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8 items-center justify-center text-center md:text-left">
            <div className="max-w-xs">
               <h3 className="text-2xl font-black text-primary-dark">L'avis de nos patients</h3>
               <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Satisfaction certifiée</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-grow">
               {[
                 { t: "Accueil parfait et équipe sérieuse.", a: "P. MBIDA" },
                 { t: "Matériel moderne et soins sans douleur.", a: "S. BELLO" },
                 { t: "Excellent suivi pour mes implants.", a: "A. DJIBO" }
               ].map((item, i) => (
                 <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <p className="text-slate-600 italic text-sm mb-3">"{item.t}"</p>
                    <p className="text-[10px] font-black text-primary-teal uppercase">{item.a}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      <Conversion />
    </>
  );
}
