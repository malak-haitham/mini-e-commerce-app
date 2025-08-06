import { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import api from '../config/axios';
import { useNavigate } from 'react-router-dom';


const Products = () => {
  const { isAdmin, user } = useAuth();
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
  try {
    const response = await api.get('/products');
    console.log("response.data.data =", response.data.data);
    
    setProducts(response.data.data.data);
  } catch (error) {
    console.error('Error fetching products:', error);
  } 
};
    fetchProducts();
  }, []);

  return (
    <Container>
      <Box display="flex" justifyContent="space-between" alignItems="center" mt={4} mb={2}>
        <Typography variant="h4">Products</Typography>
        {isAdmin() && (
          <Button 
            sx={{
                backgroundColor: '#a34054',
                '&:hover': {
                  backgroundColor: '#732f39',
                },
              }}
          variant="contained"
          onClick={() => navigate('/products/create')}>
            Create Product
          </Button>
        )}
      </Box>

      <Grid container spacing={2}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography variant="body2" color="textSecondary">
                  {product.description}
                </Typography>
                <Typography variant="subtitle1" sx={{ mt: 1 }}>
                  ${product.price}
                </Typography>
                <Box display="flex" justifyContent="center" mt={2}>
                  <Button
                  sx={{
                    color: '#8E3A47',
                    borderColor: '#8E3A47',
                    '&:hover': {
                      backgroundColor: '#f5e4e7',
                      borderColor: '#732f39',
                    },
                  }}
                    variant="outlined"
                    size="small"
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    View Details
                  </Button>
                  {isAdmin() && (
                  <Button
                   sx={{
                      backgroundColor: '#a34054',
                      '&:hover': {
                        backgroundColor: '#732f39',
                      },
                    }}
                    variant="contained"
                    size="small"
                    onClick={() => navigate(`/products/edit/${product.id}`)}
                  >
                   Edit
                 </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};
 
export default Products;