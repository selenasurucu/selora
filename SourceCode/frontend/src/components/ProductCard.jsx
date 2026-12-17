import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Card, CardActionArea, CardContent, Typography } from '@mui/material';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils';
import StockChip from './StockChip';

function ProductCard({ product, onAdded }) {
  const { addToCart } = useCart();
  const outOfStock = product.stock === 0;

    function handleAdd() {
    const added = addToCart(product);
    onAdded(product, added);
  }
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px rgba(184, 92, 120, 0.15)',
        },
      }}
    >
      {/*clicking the card opens the product detail page*/}
      <CardActionArea
        component={RouterLink}
        to={`/products/${product.id}`}
        sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <Box
          sx={{
            aspectRatio: '1',
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: '#FFFFFF',
          }}
        >
          {product.imageUrl ? (
            <Box
              component="img"
              src={product.imageUrl}
              alt={product.name}
              sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', opacity: outOfStock ? 0.5 : 1 }}
            />
          ) : (
            <Typography color="text.secondary">No image</Typography>
          )}
        </Box>

        <CardContent sx={{ flexGrow: 1, pt: 0 }}>
          <Typography variant="overline" color="primary" sx={{ lineHeight: 1.6 }}>
            {product.brand}
          </Typography>
          <Typography fontWeight={500} sx={{ mb: 1 }}>
            {product.name}
          </Typography>
          <Typography variant="h6">{formatPrice(product.price)}</Typography>
        </CardContent>
      </CardActionArea>

      <Box sx={{ px: 2, pb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <StockChip stock={product.stock} />
        <Button size="small" variant="contained" onClick={handleAdd} disabled={outOfStock}>
          Add to cart
        </Button>
      </Box>
    </Card>
  );
}

export default ProductCard;