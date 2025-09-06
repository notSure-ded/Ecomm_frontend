

import { useState, useEffect } from 'react';
import { Container, SimpleGrid, Heading, Input, Select, VStack, Text, HStack, Button, Box } from '@chakra-ui/react';
import apiService from '../api/apiService';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const exampleCategories = ["Electronics", "Books", "Clothing", "Home Goods"];

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category) params.append('category', category);
      if (minPrice) params.append('min_price', minPrice);
      if (maxPrice) params.append('max_price', maxPrice);
      
      const response = await apiService.get(`/products/?${params.toString()}`);
      setProducts(response.data || []);
    } catch (error) {
      console.error("Failed to fetch products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container maxW="container.xl" py={10}>
      
      <Box p={6} borderWidth={1} borderRadius="lg" mb={10} boxShadow="sm">
        <VStack spacing={4} align="stretch">
          <Heading size="md">Filter Products</Heading>
          <Input
            placeholder="Search products by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <HStack spacing={4}>
            <Select
              placeholder="All Categories"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {exampleCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Select>
            <Input 
                placeholder='Min Price' 
                type='number' 
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
            />
            <Input 
                placeholder='Max Price' 
                type='number'
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
            />
          </HStack>
          <Button onClick={fetchProducts} colorScheme="brand">
              Apply Filters
          </Button>
        </VStack>
      </Box>

      {/* Products Grid */}
      <Heading as="h2" size="lg" mb={6}>Our Products</Heading>
      {loading ? (
        <Text>Loading products...</Text>
      ) : (
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={8}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <Text>No products found.</Text>
          )}
        </SimpleGrid>
      )}
    </Container>
  );
};

export default HomePage;