import { useState } from 'react';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import { createProduct } from '../api/productsAPI';
import { useNavigate } from 'react-router-dom';


const CreateProduct = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const productData = {
      name,
      description,
      price: parseFloat(price),
    };
    await createProduct(productData);
    navigate('/products');
  } 
    catch (error) {
    console.error('Error creating product:',error);
  }
};

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" align="center" gutterBottom mt={4}>
        Create Product
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        <TextField
          label="Product Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <TextField
          label="Description"
          fullWidth
          margin="normal"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <TextField
          label="Price"
          fullWidth
          margin="normal"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <Button
         type="submit"
         variant="contained"
         fullWidth 
         sx={{ 
            mt: 2,
            backgroundColor: '#a34054',
              '&:hover': {
              backgroundColor: '#732f39',
         }, }}>
          Submit
        </Button>
      </Box>
    </Container>
  );
};

export default CreateProduct;
