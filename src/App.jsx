import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import CreateProduct from './components/createProduct';
import ProductDetails from './components/ProductDetails';
import EditProduct from './components/editProduct';
import Login from './components/Login';
import Products from './components/Products';
import ProtectedRoute from './components/ProductedRoute';
import Navigation from './components/Navigation';

function App() {
  return (

    <AuthProvider>
      <BrowserRouter>
      <Navigation/>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/create" element={<CreateProduct />} />
          <Route path="*" element={<Navigate to="/login" />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/products/edit/:id" element={<ProtectedRoute> <EditProduct /> </ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;