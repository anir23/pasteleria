
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, Award, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const records = await pb.collection('products').getList(1, 6, {
        filter: 'active = true',
        sort: '-created',
        $autoCancel: false
      });
      setFeaturedProducts(records.items);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const benefits = [
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Ingredientes premium',
      description: 'Utilizamos solo los mejores ingredientes para garantizar calidad excepcional'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Entrega puntual',
      description: 'Garantizamos que tu pedido llegue exactamente cuando lo necesitas'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Hecho con amor',
      description: 'Cada pastel es creado con dedicación y atención al detalle'
    }
  ];

  const testimonials = [
    {
      name: 'Sofía Ramírez',
      text: 'El pastel de cumpleaños que pedí superó todas mis expectativas. La decoración era hermosa y el sabor increíble.',
      rating: 5
    },
    {
      name: 'Carlos Mendoza',
      text: 'Excelente servicio y productos de primera calidad. Los chocoflanes son mi debilidad.',
      rating: 5
    },
    {
      name: 'Ana Torres',
      text: 'Pedí un pastel personalizado para mi boda y quedó perfecto. Altamente recomendado.',
      rating: 5
    }
  ];

  return (
    <>
      <Helmet>
        <title>Pastelería Iris - Pasteles artesanales hechos con amor</title>
        <meta name="description" content="Descubre los mejores pasteles personalizados, chocoflanes, donas y más. Entrega a domicilio en toda la ciudad." />
      </Helmet>

      <div className="min-h-screen">
        <Header />

        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="absolute inset-0 opacity-10">
            <img
              src="https://images.unsplash.com/photo-1703219659668-8672a0ff8125"
              alt="Delicious pastries"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" style={{ letterSpacing: '-0.02em' }}>
                Bienvenido a<br />
                <span className="text-primary">Pastelería Iris</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Creamos momentos dulces y memorables con pasteles artesanales hechos con los mejores ingredientes
              </p>
              <Link to="/catalog">
                <Button size="lg" className="text-lg px-8 py-6 group">
                  Ver Catálogo
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Productos destacados</h2>
              <p className="text-muted-foreground text-lg">Descubre nuestras creaciones más populares</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <img
                      src={product.image || 'https://images.unsplash.com/photo-1557803056-4acbacad87d2'}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
                        <Link to="/catalog">
                          <Button variant="outline">Ver más</Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/catalog">
                <Button variant="outline" size="lg">
                  Ver todos los productos
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Por qué elegirnos?</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="text-center p-8 h-full">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary">
                      {benefit.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Lo que dicen nuestros clientes</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-6 h-full">
                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 leading-relaxed italic">"{testimonial.text}"</p>
                    <p className="font-semibold">{testimonial.name}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
