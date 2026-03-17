
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Package, Calendar, Clock, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import pb from '@/lib/pocketbaseClient';

const OrderHistoryPage = () => {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const records = await pb.collection('orders').getList(1, 50, {
        filter: `userId = "${currentUser.id}"`,
        sort: '-created',
        $autoCancel: false
      });
      setOrders(records.items);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Pendiente': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Confirmado': 'bg-blue-100 text-blue-800 border-blue-200',
      'En Preparación': 'bg-purple-100 text-purple-800 border-purple-200',
      'Listo': 'bg-green-100 text-green-800 border-green-200',
      'Entregado': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Cargando pedidos...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Mis Pedidos - Pastelería Iris</title>
        <meta name="description" content="Historial de pedidos en Pastelería Iris" />
      </Helmet>

      <div className="min-h-screen">
        <Header />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold mb-8">Mis Pedidos</h1>

            {orders.length === 0 ? (
              <Card className="p-12 text-center">
                <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">No tienes pedidos aún</h2>
                <p className="text-muted-foreground mb-6">Explora nuestro catálogo y realiza tu primer pedido</p>
                <Button onClick={() => window.location.href = '/catalog'}>
                  Ver Catálogo
                </Button>
              </Card>
            ) : (
              <div className="space-y-6">
                {orders.map((order, index) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card>
                      <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div>
                            <CardTitle className="text-xl">
                              Pedido #{order.id.slice(0, 8)}
                            </CardTitle>
                            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{new Date(order.created).toLocaleDateString('es-ES')}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{new Date(order.created).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</span>
                              </div>
                            </div>
                          </div>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2">Productos:</h4>
                            <div className="space-y-2">
                              {order.items.map((item, idx) => (
                                <div key={idx} className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">
                                    {item.productName} x{item.quantity}
                                  </span>
                                  <span>${item.totalPrice.toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Entrega:</p>
                              <p className="font-medium">
                                {new Date(order.delivery_date).toLocaleDateString('es-ES')} - {order.delivery_time}
                              </p>
                              <p className="text-sm text-muted-foreground mt-2">{order.delivery_address}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">Método de pago:</p>
                              <p className="font-medium">{order.payment_method}</p>
                              <div className="flex items-center gap-2 mt-3">
                                <DollarSign className="w-5 h-5 text-primary" />
                                <span className="text-2xl font-bold text-primary">
                                  ${order.total.toFixed(2)}
                                </span>
                              </div>
                            </div>
                          </div>

                          {order.special_instructions && (
                            <div className="pt-4 border-t border-border">
                              <p className="text-sm text-muted-foreground mb-1">Instrucciones especiales:</p>
                              <p className="text-sm">{order.special_instructions}</p>
                            </div>
                          )}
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
    </>
  );
};

export default OrderHistoryPage;
