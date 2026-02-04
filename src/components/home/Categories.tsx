import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Code2,
  Palette,
  TrendingUp,
  Users,
  Database,
  Package,
  DollarSign,
  Scale,
  ArrowUpRight,
} from 'lucide-react';

const categories = [
  { icon: Code2, label: 'Engineering', count: 2400, gradient: 'from-blue-500 to-blue-600' },
  { icon: Palette, label: 'Design', count: 1850, gradient: 'from-purple-500 to-purple-600' },
  { icon: TrendingUp, label: 'Marketing', count: 980, gradient: 'from-green-500 to-green-600' },
  { icon: Users, label: 'Sales', count: 1200, gradient: 'from-orange-500 to-orange-600' },
  { icon: Database, label: 'Data Science', count: 750, gradient: 'from-cyan-500 to-cyan-600' },
  { icon: Package, label: 'Product', count: 640, gradient: 'from-pink-500 to-pink-600' },
  { icon: DollarSign, label: 'Finance', count: 520, gradient: 'from-emerald-500 to-emerald-600' },
  { icon: Scale, label: 'Legal', count: 280, gradient: 'from-amber-500 to-amber-600' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export function Categories() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-coral font-semibold text-sm tracking-wider uppercase mb-2 block"
          >
            Explore Categories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-display font-bold text-foreground"
          >
            Browse by Category
          </motion.h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {categories.map((category) => (
            <motion.div
              key={category.label}
              variants={itemVariants}
            >
              <Link
                to={`/jobs?category=${encodeURIComponent(category.label)}`}
                className="group block relative overflow-hidden"
              >
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="p-6 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-xl transition-all relative"
                >
                  {/* Hover gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`} />
                  
                  <div className="relative">
                    <motion.div 
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-4 shadow-lg`}
                    >
                      <category.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                          {category.label}
                        </h3>
                        <p className="text-sm text-muted-foreground">{category.count.toLocaleString()} jobs</p>
                      </div>
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        whileHover={{ opacity: 1, x: 0 }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ArrowUpRight className="w-5 h-5 text-primary" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
