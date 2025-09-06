import { useState, useEffect } from 'react';
import { Container, Heading, Box, Text, VStack, HStack, Button, IconButton, useToast } from '@chakra-ui/react';
import { DeleteIcon } from '@chakra-ui/icons';
import apiService from '../api/apiService';

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  const fetchCart = async () => {
    try {
      const response = await apiService.get('/cart/');
      setCart(response.data);
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemoveItem = async (itemId) => {
    try {
      await apiService.delete(`/cart/items/${itemId}/`);
      fetchCart(); 
      toast({
        title: 'Item removed.',
        status: 'info',
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };
  
  const handleUpdateQuantity = async (itemId, newQuantity) => {
    try {
      await apiService.put(`/cart/items/${itemId}/`, { quantity: newQuantity });
      fetchCart();
    } catch (error) {
      console.error("Failed to update quantity:", error)
    }
  }

  if (loading) {
    return <Container>Loading...</Container>;
  }

  if (!cart || cart.items.length === 0) {
    return <Container centerContent><Heading mt={10}>Your cart is empty.</Heading></Container>;
  }

  return (
    <Container maxW="container.lg" mt={8}>
      <Heading mb={6}>Your Shopping Cart</Heading>
      <VStack spacing={4} align="stretch">
        {cart.items.map(item => (
          <HStack key={item.id} p={4} borderWidth="1px" borderRadius="md" justifyContent="space-between">
            <Box>
              <Text fontWeight="bold">{item.product.name}</Text>
              <Text>${item.product.price}</Text>
            </Box>
            <HStack>
              <Button size="sm" onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}>-</Button>
              <Text>{item.quantity}</Text>
              <Button size="sm" onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>+</Button>
            </HStack>
            <Text>Total: ${item.total_price}</Text>
            <IconButton
              aria-label="Remove item"
              icon={<DeleteIcon />}
              colorScheme="red"
              onClick={() => handleRemoveItem(item.id)}
            />
          </HStack>
        ))}
        <Box textAlign="right" p={4} borderWidth="1px" borderRadius="md">
            <Heading size="lg">Grand Total: ${cart.grand_total}</Heading>
        </Box>
      </VStack>
    </Container>
  );
};

export default CartPage;