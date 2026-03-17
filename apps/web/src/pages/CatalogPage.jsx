
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProductDetailModal from '@/components/ProductDetailModal.jsx';
import pb from '@/lib/pocketbaseClient';

const categoryImages = {
  'Pasteles Personalizados': [
    'https://images.unsplash.com/photo-1645171719925-26273d175233',
    'https://images.unsplash.com/photo-1703014108931-2f05825f2733',
    'https://images.unsplash.com/photo-1659533241862-eea3dec8f134',
    'https://images.unsplash.com/photo-1574123575415-163b2c0fcebc'
  ],
  'Chocoflanes': [
    'https://images.unsplash.com/photo-1509501839031-080d4f9e490d',
    'https://images.unsplash.com/photo-1702728117204-9f178761b2dd'
  ],
  'Quequitos': [
    'https://images.unsplash.com/photo-1581197381047-d1714159a861',
    'https://images.unsplash.com/photo-1573036714088-9d3ff975fd3c',
    'https://images.unsplash.com/photo-1612476957058-3328f66cbea7'
  ],
  'Donas': [
    'https://images.unsplash.com/photo-1658177247489-f6afd59bad5d',
    'https://images.unsplash.com/photo-1589997215919-84ed3a2d51f4',
    'https://images.unsplash.com/photo-1590518507012-61c2872690b1',
    'https://images.unsplash.com/photo-1594050349287-0b629a8588e4'
  ],
  'Panqueques': [
    'https://images.unsplash.com/photo-1613320582023-276f8e9b721e',
    'https://images.unsplash.com/photo-1691252117571-9ee0b22a7b5f',
    'https://images.unsplash.com/photo-1559598467-8be25b6dc34f'
  ]
};

const CatalogPage = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const categories = [
    { value: 'all', label: 'Todos' },
    { value: 'Pasteles Personalizados', label: 'Pasteles Personalizados' },
    { value: 'Chocoflanes', label: 'Chocoflanes' },
    { value: 'Quequitos', label: 'Quequitos' },
    { value: 'Donas', label: 'Donas' },
    { value: 'Panqueques', label: 'Panqueques' }
  ];

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const fetchProducts = async () => {
    try {
      const filter = selectedCategory === 'all' 
        ? 'active = true'
        : `active = true && category = "${selectedCategory}"`;

      const records = await pb.collection('products').getFullList({
        filter,
        sort: 'name',
        $autoCancel: false
      });

      // Map the records to include the new high-quality images based on category
      const categoryCounts = {};
      const mappedRecords = records.map(product => {
        const cat = product.category;
        if (!categoryCounts[cat]) categoryCounts[cat] = 0;
        
        const images = categoryImages[cat] || categoryImages['Pasteles Personalizados'];
        const imageIndex = categoryCounts[cat] % images.length;
        categoryCounts[cat]++;
        
        return {
          ...product,
          image: images[imageIndex]
        };
      });

      setProducts(mappedRecords);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Catálogo - Pastelería Iris</title>
        <meta name="description" content="Explora nuestro catálogo completo de pasteles, chocoflanes, donas y más productos artesanales." />
      </Helmet>

      <div className="min-h-screen">
        <Header />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Nuestro Catálogo</h1>
            <p className="text-muted-foreground text-lg text-center mb-8">
              Descubre todos nuestros productos artesanales
            </p>

            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-12">
              <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto gap-2 bg-muted/50 p-2">
                {categories.map(category => (
                  <TabsTrigger
                    key={category.value}
                    value={category.value}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    {category.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            {products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No hay productos disponibles en esta categoría</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full flex flex-col">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover"
                      />
                      <CardContent className="p-4 flex-1 flex flex-col">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                            {product.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-auto">
                          <span className="text-xl font-bold text-primary">
                            ${product.price.toFixed(2)}
                          </span>
                          <Button
                            onClick={() => handleProductClick(product)}
                            size="sm"
                          >
                            Ver detalles
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        <Footer />
      </div>

      <ProductDetailModal
        product={selectedProduct}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
};

export default CatalogPage;
