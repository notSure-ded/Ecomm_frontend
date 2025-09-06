

import { Box, Image, Text, Button, useToast, Badge } from '@chakra-ui/react';
import apiService from '../api/apiService';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const toast = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await apiService.post('/cart/', {
        product_id: product.id,
        quantity: 1,
      });
      toast({
        title: 'Success',
        description: `${product.name} added to cart.`,
        status: 'success',
        duration: 2000,
        isClosable: true,
        position: 'top',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to add item to cart.',
        status: 'error',
        duration: 2000,
        isClosable: true,
        position: 'top',
      });
    }
  };

  return (
    <Box 
      borderWidth="1px" 
      borderRadius="lg" 
      overflow="hidden"
      boxShadow="sm"
      transition="all 0.2s"
      _hover={{ boxShadow: "lg", transform: "translateY(-2px)" }}
    >
      <Image 
        src={product.image_url || 'https://via.placeholder.com/300'} 
        alt={product.name} 
        height="200px"
        width="100%"
        objectFit="cover"
      />
      <Box p="6">
        <Badge borderRadius="full" px="2" colorScheme="teal" mb={2}>
          {product.category}
        </Badge>
        <Text mt="1" fontWeight="semibold" as="h4" lineHeight="tight" isTruncated>
          {product.name}
        </Text>
        <Text fontSize="xl" fontWeight="600" color="brand.600">
          ${Number(product.price).toFixed(2)}
        </Text>
        <Button mt={4} colorScheme="brand" onClick={handleAddToCart} width="full">
          Add to Cart
        </Button>
      </Box>
    </Box>
  );
};

export default ProductCard;