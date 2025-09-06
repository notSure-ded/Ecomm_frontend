import { Box, Flex, Button, Heading, Spacer, Link as ChakraLink } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logoutUser } = useAuth();

  return (
    <Flex as="nav" p="4" bg="teal.500" color="white" alignItems="center">
      <RouterLink to="/">
        <Heading size="md">E-Commerce</Heading>
      </RouterLink>
      <Spacer />
      <Box>
        <RouterLink to="/">
          <Button variant="ghost" mr="4">Products</Button>
        </RouterLink>
        <RouterLink to="/cart">
          <Button variant="ghost" mr="4">Cart</Button>
        </RouterLink>
        {user ? (
          <Button onClick={logoutUser} colorScheme="red">Logout</Button>
        ) : (
          <>
            <RouterLink to="/login">
              <Button variant="ghost" mr="4">Login</Button>
            </RouterLink>
            <RouterLink to="/signup">
              <Button variant="ghost">Sign Up</Button>
            </RouterLink>
          </>
        )}
      </Box>
    </Flex>
  );
};

export default Navbar;