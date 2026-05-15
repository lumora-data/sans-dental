import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function ConversionBridge() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md md:hidden"
        >
          <div className="glass-card bg-primary-dark/95 border-primary-teal/20 p-2 rounded-2xl flex items-center gap-2 shadow-2xl">
            <Button size="lg" className="flex-1 bg-primary-teal hover:bg-teal-600 h-12 rounded-xl text-white font-bold gap-2" asChild>
              <Link to="/contact">
                <Calendar className="w-5 h-5" />
                RDV Express
              </Link>
            </Button>
            <div className="flex gap-2 p-1">
              <a 
                href="tel:674139413" 
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                title="Appeler"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/237674139413" 
                className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white hover:bg-green-600 transition-colors"
                title="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
