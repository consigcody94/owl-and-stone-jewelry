'use client';

import Link from 'next/link';
import { getFeaturedProducts } from '@/lib/data/products';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function FeaturedProducts() {
  const featured = getFeaturedProducts();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="featured" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden">
      {/* Gold trim top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-gold to-transparent" />

      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, #c9a961 1px, transparent 0)',
        backgroundSize: '50px 50px'
      }} />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-accent-gold/5 via-transparent to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          {/* Decorative element */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-px bg-gradient-to-r from-transparent via-accent-gold to-transparent mx-auto mb-8"
          />

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold mb-4 sm:mb-6 tracking-luxury text-white px-4">
            Featured Collection
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-serif font-light text-accent-platinum tracking-wide italic px-4">
            Handcrafted pieces that embody timeless elegance
          </p>

          {/* Decorative element */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-px bg-gradient-to-r from-transparent via-accent-gold to-transparent mx-auto mt-8"
          />
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {featured.map((product, index) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                href={`/shop/${product.id}`}
                className="group bg-gradient-to-br from-primary-lighter/50 to-primary/80 backdrop-blur-xl rounded-2xl overflow-hidden shadow-luxury-xl hover:shadow-[0_0_40px_rgba(201,169,97,0.3)] transition-all duration-500 block relative"
              >
                {/* Luxury gold border effect */}
                <div className="absolute inset-0 border-2 border-accent-gold/20 group-hover:border-accent-gold transition-colors duration-500 rounded-2xl" />

                <div className="aspect-square bg-gradient-to-br from-neutral-warm to-white relative overflow-hidden">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    quality={95}
                    loading="lazy"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Quick view hint on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="bg-accent-gold/90 backdrop-blur-sm text-primary px-6 py-3 rounded-full text-xs font-sans font-bold uppercase tracking-ultra-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      View Details
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 lg:p-8">
                  {/* Decorative line */}
                  <div className="w-8 h-px bg-accent-gold mb-3 sm:mb-4 group-hover:w-12 sm:group-hover:w-16 transition-all duration-500" />

                  <h3 className="text-xl sm:text-2xl font-serif font-semibold mb-2 sm:mb-3 text-white group-hover:text-accent-gold transition-colors duration-500 tracking-wide">
                    {product.name}
                  </h3>

                  <p className="text-neutral-gray text-xs sm:text-sm mb-4 sm:mb-5 line-clamp-2 font-light leading-relaxed">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <p className="text-2xl sm:text-3xl font-display font-semibold text-accent-gold tracking-wide">
                      ${product.price.toLocaleString()}
                    </p>
                    <span className="text-[10px] sm:text-xs uppercase tracking-ultra-wide text-accent-platinum group-hover:text-accent-gold transition-colors duration-500 font-sans font-medium">
                      View →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12 sm:mt-14 lg:mt-16"
        >
          <Link
            href="/shop"
            className="group inline-block relative overflow-hidden px-10 py-4 sm:px-14 sm:py-4 lg:px-16 lg:py-5 border-2 border-accent-gold text-accent-gold font-sans font-medium text-xs sm:text-sm tracking-ultra-wide uppercase rounded-full hover:text-primary transition-all duration-500 shadow-[0_0_20px_rgba(201,169,97,0.2)] hover:shadow-[0_0_40px_rgba(201,169,97,0.4)] active:scale-95"
          >
            <span className="relative z-10">View All Products</span>
            <div className="absolute inset-0 bg-accent-gold transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out rounded-full" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
