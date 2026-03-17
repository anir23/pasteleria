
import React, { useState, useEffect } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useCart } from '@/contexts/CartContext.jsx';
import pb from '@/lib/pocketbaseClient';
import { toast } from 'sonner';

const ProductDetailModal = ({ product, open, onClose }) => {
  const [customizations, setCustomizations] = useState({
    flavor: null,
    size: null,
    decoration: null,
    customMessage: ''
  });
  const [quantity, setQuantity] = useState(1);
  const [options, setOptions] = useState({ flavors: [], sizes: [], decorations: [] });
  const { addToCart } = useCart();

  useEffect(() => {
    if (open) {
      fetchCustomizationOptions();
      setQuantity(1);
      setCustomizations({ flavor: null, size: null, decoration: null, customMessage: '' });
    }
  }, [open]);

  const fetchCustomizationOptions = async () => {
    try {
      const records = await pb.collection('customization_options').getFullList({ $autoCancel: false });
      setOptions({
        flavors: records.filter(r => r.type === 'Sabor'),
        sizes: records.filter(r => r.type === 'Tamaño'),
        decorations: records.filter(r => r.type === 'Decoración')
      });
    } catch (error) {
      console.error('Error fetching options:', error);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, customizations, quantity);
    toast.success('Producto agregado al carrito');
    onClose();
  };

  const getTotalPrice = () => {
    const sizePrice = customizations.size?.price || 0;
    const decorationPrice = customizations.decoration?.price || 0;
    return (product.price + sizePrice + decorationPrice) * quantity;
  };

  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{product.name}</DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <img
              src={product.image || 'https://images.unsplash.com/photo-1645171719925-26273d175233'}
              alt={product.name}
              className="w-full h-64 object-cover rounded-xl"
            />
          </div>

          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            <div className="text-2xl font-semibold text-primary">
              ${product.price.toFixed(2)}
            </div>

            <div className="space-y-4 pt-4">
              {options.flavors.length > 0 && (
                <div>
                  <Label>Sabor</Label>
                  <Select
                    value={customizations.flavor?.id}
                    onValueChange={(value) => {
                      const flavor = options.flavors.find(f => f.id === value);
                      setCustomizations(prev => ({ ...prev, flavor }));
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un sabor" />
                    </SelectTrigger>
                    <SelectContent>
                      {options.flavors.map(flavor => (
                        <SelectItem key={flavor.id} value={flavor.id}>
                          {flavor.name} {flavor.price > 0 && `(+$${flavor.price.toFixed(2)})`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {options.sizes.length > 0 && (
                <div>
                  <Label>Tamaño</Label>
                  <Select
                    value={customizations.size?.id}
                    onValueChange={(value) => {
                      const size = options.sizes.find(s => s.id === value);
                      setCustomizations(prev => ({ ...prev, size }));
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un tamaño" />
                    </SelectTrigger>
                    <SelectContent>
                      {options.sizes.map(size => (
                        <SelectItem key={size.id} value={size.id}>
                          {size.name} {size.price > 0 && `(+$${size.price.toFixed(2)})`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {options.decorations.length > 0 && (
                <div>
                  <Label>Decoración</Label>
                  <Select
                    value={customizations.decoration?.id}
                    onValueChange={(value) => {
                      const decoration = options.decorations.find(d => d.id === value);
                      setCustomizations(prev => ({ ...prev, decoration }));
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una decoración" />
                    </SelectTrigger>
                    <SelectContent>
                      {options.decorations.map(decoration => (
                        <SelectItem key={decoration.id} value={decoration.id}>
                          {decoration.name} {decoration.price > 0 && `(+$${decoration.price.toFixed(2)})`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div>
                <Label>Mensaje personalizado (opcional)</Label>
                <Textarea
                  placeholder="Ej: Feliz cumpleaños María"
                  value={customizations.customMessage}
                  onChange={(e) => setCustomizations(prev => ({ ...prev, customMessage: e.target.value }))}
                  className="resize-none"
                  rows={3}
                />
              </div>

              <div>
                <Label>Cantidad</Label>
                <div className="flex items-center space-x-3 mt-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="text-lg font-medium w-12 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-medium">Total:</span>
                  <span className="text-2xl font-bold text-primary">
                    ${getTotalPrice().toFixed(2)}
                  </span>
                </div>
                <Button onClick={handleAddToCart} className="w-full" size="lg">
                  Agregar al Carrito
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetailModal;
