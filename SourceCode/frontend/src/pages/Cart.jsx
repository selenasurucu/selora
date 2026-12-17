import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Alert, Box, Button, Card, Dialog, DialogActions, DialogContent, DialogContentText,
  DialogTitle, Divider, Grid, IconButton, Stack, Tooltip, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import api, { getErrorMessage } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils';

function Cart() {
  const { user } = useAuth();
  const { items, updateQuantity, removeFromCart, clearCart, totalCount, totalPrice } = useCart();
  const navigate = useNavigate();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [buying, setBuying] = useState(false);
  const [error, setError] = useState('');

  async function handleBuy() {
    setBuying(true);
    setError('');
    try {
      const res = await api.post('/orders', {
        items: items.map((item) => ({ productId: item.id, quantity: item.quantity })),
      });
      clearCart();
      // order history page shows a thank you message for the new order
      navigate('/orders', { state: { newOrderId: res.data.id } });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBuying(false);
      setConfirmOpen(false);
    }
  }

  // empty cart
  if (items.length === 0) {
    return (
      <Card sx={{ maxWidth: 480, mx: 'auto', mt: 4, p: 5, textAlign: 'center' }}>
        <ShoppingBagOutlinedIcon sx={{ fontSize: 56, color: 'primary.light', mb: 1 }} />
        <Typography variant="h5" sx={{ mb: 1 }}>Your cart is empty</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Discover products from your favorite brands.
        </Typography>
        <Button component={RouterLink} to="/" variant="contained">Start shopping</Button>
      </Card>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>My cart</Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3}>
        {/* cart items */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={2}>
            {items.map((item) => (
              <Card key={item.id} sx={{ p: 2 }}>
                <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                  <Box
                    component={RouterLink}
                    to={`/products/${item.id}`}
                    sx={{
                      width: 88,
                      height: 88,
                      flexShrink: 0,
                      borderRadius: 2,
                      bgcolor: '#FFFFFF',
                      border: '1px solid #F8E1E8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}
                  >
                    {item.imageUrl && (
                      <Box component="img" src={item.imageUrl} alt={item.name} sx={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain' }} />
                    )}
                  </Box>

                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography variant="overline" color="primary" sx={{ lineHeight: 1.4 }}>{item.brand}</Typography>
                    <Typography noWrap sx={{ fontWeight: 500 }}>{item.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{formatPrice(item.price)} each</Typography>
                  </Box>

                  {/* quantity can be between 1 and stock */}
                  <Stack
                    direction="row"
                    sx={{ alignItems: 'center', flexShrink: 0, border: '1px solid #F3C6D3', borderRadius: 999 }}
                  >
                    <IconButton size="small" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    <Typography sx={{ minWidth: 28, textAlign: 'center' }}>{item.quantity}</Typography>
                    <IconButton size="small" onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={item.quantity >= item.stock}>
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Stack>

                  <Typography sx={{ fontWeight: 600, minWidth: 90, textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
                    {formatPrice(Number(item.price) * item.quantity)}
                  </Typography>

                  <Tooltip title="Remove">
                    <IconButton onClick={() => removeFromCart(item.id)}>
                      <DeleteOutlinedIcon />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Card>
            ))}
          </Stack>
        </Grid>

        {/* order summary */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ p: 3, position: { md: 'sticky' }, top: { md: 96 } }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Order summary</Typography>

            <Stack spacing={1}>
              <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                <Typography color="text.secondary">Items</Typography>
                <Typography>{totalCount}</Typography>
              </Stack>
              <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                <Typography color="text.secondary">Subtotal</Typography>
                <Typography>{formatPrice(totalPrice)}</Typography>
              </Stack>
              <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                <Typography color="text.secondary">Shipping</Typography>
                <Typography color="success.main">Free</Typography>
              </Stack>
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h6" color="primary">{formatPrice(totalPrice)}</Typography>
            </Stack>

            {user ? (
              <Button variant="contained" size="large" fullWidth onClick={() => setConfirmOpen(true)}>
                Complete purchase
              </Button>
            ) : (
              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={() => navigate('/login', { state: { from: '/cart' } })}
              >
                Sign in to buy
              </Button>
            )}
          </Card>
        </Grid>
      </Grid>

      {/* asks the user before creating the order */}
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Confirm your order</DialogTitle>
        <DialogContent>
          <DialogContentText>
            You are buying {totalCount} item(s) for a total of {formatPrice(totalPrice)}. Do you want to continue?
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setConfirmOpen(false)} disabled={buying}>Cancel</Button>
          <Button variant="contained" onClick={handleBuy} disabled={buying}>
            {buying ? 'Placing order...' : 'Yes, buy now'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Cart;