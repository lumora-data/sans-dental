import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, MapPin, MessageCircle, Clock, Calendar, ShieldCheck } from 'lucide-react';
import staffImage1 from '/images/image-01.webp';
import staffImage2 from '/images/image-02.webp';
import staffImage3 from '/images/image-03.webp';

const staffImages = [
  staffImage1,
  staffImage2,
  staffImage3,
];

export default function Contact() {
  return (
    <div className="bg-white min-h-screen">
      {/* Premium Header */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-primary-dark">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#0d948815,transparent)]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-primary-teal font-black uppercase tracking-[0.3em] text-xs mb-6 block">Prendre Contact</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-tight">
              Parlons de votre <span className="text-gradient">sourire</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Une question sur un traitement ? Un rendez-vous urgent ? Notre équipe à Ngaoundéré est à votre entière disposition.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 -mt-16 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Direct Channels */}
            <div className="space-y-6">
              {[
                {
                  icon: Phone,
                  label: "Appel Direct",
                  value: "6 74 13 94 13",
                  href: "tel:674139413",
                  color: "text-blue-600",
                  bg: "bg-blue-50"
                },
                {
                  icon: MessageCircle,
                  label: "WhatsApp",
                  value: "Cliquez pour discuter",
                  href: "https://wa.me/237674139413",
                  color: "text-green-600",
                  bg: "bg-green-50"
                }
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="group block glass-card p-8 rounded-[2rem] hover:bg-slate-50 transition-all duration-500 border-slate-100"
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">{item.label}</p>
                      <p className="text-xl font-black text-primary-dark">{item.value}</p>
                    </div>
                  </div>
                </motion.a>
              ))}
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Card className="rounded-[2rem] border-none shadow-2xl bg-primary-teal text-white overflow-hidden p-0">
                  <CardContent className="p-10">
                    <ShieldCheck className="w-12 h-12 mb-6 opacity-50" />
                    <h3 className="text-2xl font-black mb-4">Urgence ?</h3>
                    <p className="text-teal-50 font-medium mb-8 leading-relaxed">
                      Nous libérons des créneaux chaque jour pour les douleurs aiguës et urgences dentaires.
                    </p>
                    <Button className="w-full bg-white text-primary-teal hover:bg-slate-50 h-14 font-bold rounded-xl" asChild>
                      <a href="tel:674139413">Appeler Maintenant</a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Main Info Card */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2"
            >
              <div className="glass-card rounded-[3rem] overflow-hidden border-slate-100 overflow-hidden shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="p-10 lg:p-14 border-b md:border-b-0 md:border-r border-slate-100 bg-white">
                    <h3 className="text-3xl font-black text-primary-dark mb-10">Cabinet D'Excellence</h3>
                    
                    <div className="space-y-10">
                      <div>
                        <div className="flex items-center gap-3 text-primary-teal mb-3">
                          <MapPin className="w-5 h-5 font-bold" />
                          <span className="text-xs uppercase font-black tracking-widest">Localisation</span>
                        </div>
                        <p className="text-lg font-bold text-slate-600 leading-relaxed">
                          8HCR+473, Ngaoundéré<br/>Cameroun
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center gap-3 text-primary-teal mb-3">
                          <Clock className="w-5 h-5 font-bold" />
                          <span className="text-xs uppercase font-black tracking-widest">Disponibilités</span>
                        </div>
                        <div className="space-y-2 text-lg font-bold text-slate-600">
                          <div className="flex justify-between">
                            <span>Lun - Ven</span>
                            <span className="text-primary-dark">08h - 18h</span>
                          </div>
                          <div className="flex justify-between opacity-60">
                            <span>Samedi</span>
                            <span className="text-primary-dark">08h - 14h</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-12">
                      <Button size="lg" className="w-full h-16 bg-primary-dark text-white hover:bg-slate-800 font-bold rounded-2xl gap-3 shadow-xl" asChild>
                        <a href="https://wa.me/237674139413">
                          <Calendar className="w-5 h-5" />
                          Réserver par message
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div className="bg-slate-50 relative min-h-[400px]">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15814.7330752175!2d13.5833!3d7.3333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sfr!2scm" 
                      className="absolute inset-0 w-full h-full border-0 grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition-all duration-700"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      title="Google Maps Location"
                    />
                    <div className="absolute top-6 left-6 glass-card p-3 rounded-xl pointer-events-none">
                      <p className="text-[10px] font-black uppercase text-primary-dark">Position Temps Réel</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex flex-col md:flex-row gap-8 items-center justify-between p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-ping" />
                  <p className="text-sm font-bold text-slate-600">Cabinet ouvert actuellement • Prêt à vous recevoir</p>
                </div>
                <div className="flex -space-x-2">
                  {staffImages.map((image, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white overflow-hidden shadow-sm">
                      <img src={image} alt={`Staff ${i + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <div className="ml-3 text-xs font-bold text-slate-400 self-center">+ Équipe médicale</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
