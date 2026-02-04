import { motion } from 'framer-motion';
import { UserPlus, Search, Send, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    title: 'Create Profile',
    description: 'Build your professional profile and showcase your skills to potential employers.',
  },
  {
    icon: Search,
    title: 'Find Jobs',
    description: 'Browse thousands of opportunities filtered by your preferences and expertise.',
  },
  {
    icon: Send,
    title: 'Apply Easily',
    description: 'Submit applications with one click using your saved profile and resume.',
  },
  {
    icon: CheckCircle2,
    title: 'Get Hired',
    description: 'Connect with employers, ace your interviews, and land your dream job.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export function HowItWorks() {
  return (
    <section className="py-24 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-coral font-semibold text-sm tracking-wider uppercase mb-2 block"
          >
            Simple Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4"
          >
            How JobFlow Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Getting started is easy. Follow these simple steps to begin your journey 
            towards your next great opportunity.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              variants={itemVariants}
              className="relative group"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <motion.div 
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.15, duration: 0.5 }}
                  className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-primary/10 origin-left" 
                />
              )}
              
              <motion.div 
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="relative bg-card rounded-2xl p-8 shadow-md hover:shadow-xl transition-all border border-transparent hover:border-primary/20"
              >
                {/* Step Number */}
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                  className="absolute -top-4 left-8 w-8 h-8 bg-coral-gradient rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold shadow-coral"
                >
                  {index + 1}
                </motion.div>
                
                <motion.div 
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center mb-6 mt-2 group-hover:bg-primary/10 transition-colors"
                >
                  <step.icon className="w-7 h-7 text-coral group-hover:text-primary transition-colors" />
                </motion.div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
