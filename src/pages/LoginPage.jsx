

import { useState } from 'react';
import {
  Box, Button, Container, FormControl, FormLabel,
  Input, Heading, VStack, useToast
} from '@chakra-ui/react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  
const handleSubmit = async (e) => {
    e.preventDefault();
    
 
    console.log("--- Sending to Backend ---");
    console.log(`Email: '${email}'`);
    console.log(`Password: '${password}'`);
    console.log("--------------------------");

    try {
      await loginUser(email, password);
      navigate('/');
    } catch (error) {
      toast({
        title: "Login Failed",
        description: "Invalid credentials. Please check your email and password.",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    }
  };
  return (
    <Container centerContent>
      <Box
        as="form"
        onSubmit={handleSubmit}
        w="100%" maxW="md" p={8}
        borderWidth={1} borderRadius={8} boxShadow="lg" mt={12}
      >
        <VStack spacing={4}>
          <Heading>Login</Heading>
          <FormControl isRequired>
            <FormLabel htmlFor='email'>Email Address</FormLabel>
            <Input
              id='email'
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel htmlFor='password'>Password</FormLabel>
            <Input
              id='password'
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </FormControl>
          <Button type="submit" colorScheme="teal" width="full" mt={4}>
            Login
          </Button>
        </VStack>
      </Box>
    </Container>
  );
};

export default LoginPage;