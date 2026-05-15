import { Button } from '@/components/ui/button';
import { MessageCircle, Phone, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Conversion() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary-dark" />
      <div className="absolute top-0 right-0 w-[40%] h-full bg-primary-teal opacity-10 skew-x-12 translate-x-1/2" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="w-20 h-20 bg-primary-teal/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Phone className="w-8 h-8 text-primary-teal animate-bounce" />
          </div>
          
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-tight">
            N'attendez pas qu'une <span className="text-primary-teal underline decoration-primary-teal/30 underline-offset-8">douleur</span> vous arrête
          </h2>
          
          <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Un problème dentaire traité tôt évite des complications coûteuses et douloureuses. Rejoignez les +2,500 patients qui nous font confiance.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" className="bg-primary-teal hover:bg-teal-700 text-white w-full sm:w-auto h-16 px-10 text-xl font-bold rounded-2xl shadow-2xl shadow-primary-teal/30 group" asChild>
              <a href="tel:674139413">
                <Phone className="mr-2 w-6 h-6" />
                Appeler maintenant
                <ArrowRight className="ml-2 w-5 h-5 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </a>
            </Button>
            
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-16 px-10 text-xl font-bold rounded-2xl border-white/10 text-white hover:bg-white/5" asChild>
              <a href="https://wa.me/237674139413?text=Bonjour%20SAN%E2%80%99S%20DENTAL%2C%20je%20souhaite%20prendre%20rendez-vous%20pour%20une%20consultation%20dentaire.">
                <MessageCircle className="mr-2 w-6 h-6 text-green-500" />
                WhatsApp
              </a>
            </Button>
          </div>
          
          <p className="mt-12 text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">
            Engagement • Rigueur • Excellence
          </p>
        </motion.div>
      </div>
    </section>
  );
}
