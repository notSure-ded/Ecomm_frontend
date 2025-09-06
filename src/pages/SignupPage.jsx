
import { useState } from 'react';
import { Box, Button, Container, FormControl, FormLabel, Input, Heading, VStack, useToast } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import apiService from '../api/apiService';

const SignupPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState(''); 
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted. Attempting to register..."); 

    if (password !== password2) {
      toast({
        title: 'Error',
        description: "Passwords do not match.",
        status: 'error',
        duration: 4000,
        isClosable: true,
      });
      console.error("Passwords do not match."); 
      return;
    }

    const registrationData = {
      username,
      email,
      password,
      password2,
    };

    console.log("Sending data to backend:", registrationData); 

    try {
      const response = await apiService.post('/register/', registrationData);
      console.log("Registration successful, response:", response.data); 

      toast({
        title: 'Account created.',
        description: "You can now log in.",
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      navigate('/login');
    } catch (error) {
      console.error("Registration API call failed:", error.response || error); 

      const errorData = error.response?.data;
      let description = 'Unable to create your account.';
      if (errorData) {
        
        description = Object.values(errorData).flat().join(' ');
      }
      
      toast({
        title: 'Registration Failed',
        description: description,
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <Container centerContent>
      <Box 
        as="form" 
        onSubmit={handleSubmit}
        w="100%" 
        maxW="md" 
        p={8} 
        borderWidth={1} 
        borderRadius={8} 
        boxShadow="lg" 
        mt={12}
      >
        <VStack spacing={4}>
          <Heading>Sign Up</Heading>
          <FormControl isRequired>
            <FormLabel>Username</FormLabel>
            <Input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Email</FormLabel>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Password</FormLabel>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </FormControl>
          
          <FormControl isRequired>
            <FormLabel>Confirm Password</FormLabel>
            <Input type="password" value={password2} onChange={(e) => setPassword2(e.target.value)} />
          </FormControl>

          <Button type="submit" colorScheme="teal" width="full">
            Sign Up
          </Button>
        </VStack>
      </Box>
    </Container>
  );
};

export default SignupPage;