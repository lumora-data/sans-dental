import { Button } from '@/components/ui/button';
import { Phone, ArrowRight, Star, Users, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import heroImage from '/images/image-01.webp';
import patientImage1 from '/images/image-02.webp';
import patientImage2 from '/images/image-03.webp';
import patientImage3 from '/images/image-04.webp';
import patientImage4 from '/images/image-05.webp';

const patientImages = [
  patientImage1,
  patientImage2,
  patientImage3,
  patientImage4,
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-24 lg:pt-24 lg:pb-32">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary-teal/5 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-40" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-teal/10 text-primary-teal text-sm font-semibold mb-6">
              <Star className="w-4 h-4 fill-primary-teal" />
              <span>Le cabinet dentaire N°1 à Ngaoundéré</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary-dark leading-[1.05] mb-8">
              Votre sourire mérite <span className="text-gradient">l'excellence</span> dentaire
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Chez SAN’S DENTAL, nous combinons expertise chirurgicale et technologies avancées pour des soins durables, du simple contrôle à l’implantologie complète.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <Button size="lg" className="bg-primary-teal hover:bg-teal-700 text-white w-full sm:w-auto h-14 px-8 text-lg font-bold rounded-xl shadow-lg shadow-primary-teal/20" asChild>
                <Link to="/contact">
                  Prendre rendez-vous
                  <ArrowRight className="ml-2 w-5 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-bold rounded-xl border-slate-200 hover:bg-slate-50" asChild>
                <a href="tel:674139413">
                  <Phone className="mr-2 w-5 h-5" />
                  Appeler le cabinet
                </a>
              </Button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-8 pt-8 border-t border-slate-100">
              <div className="flex -space-x-3">
                {patientImages.map((image, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={image} alt={`Patient ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-primary-dark">+2,500 patients</p>
                <p className="text-xs text-slate-500 font-medium">nous font confiance à Ngaoundéré</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
              <img 
                src={heroImage} 
                alt="Cabinet dentaire moderne SAN'S DENTAL"
                className="w-full h-auto aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 to-transparent" />
            </div>
            
            {/* Floating Info Cards */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -right-6 top-1/4 glass-card p-4 rounded-2xl z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Expertise</p>
                  <p className="text-sm font-extrabold text-primary-dark">Certification Pro</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="absolute -left-10 bottom-1/4 glass-card p-5 rounded-2xl z-20 hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Users className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-black text-primary-dark">98%</p>
                  <p className="text-xs font-bold text-slate-500">Satisfaction Patients</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
