import { useEffect, useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  Alert, Avatar, Box, Button, Card, Chip, CircularProgress, Divider, Stack, Typography,
} from '@mui/material';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import api, { getErrorMessage } from '../api';
import { formatDate, formatPrice } from '../utils';

function Orders() {
  const location = useLocation();
  // comes from the cart page after a successful purchase
  const newOrderId = location.state?.newOrderId;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/orders/my')
      .then((res) => setOrders(res.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (orders.length === 0) {
    return (
      <Card sx={{ maxWidth: 480, mx: 'auto', mt: 4, p: 5, textAlign: 'center' }}>
        <ReceiptLongOutlinedIcon sx={{ fontSize: 56, color: 'primary.light', mb: 1 }} />
        <Typography variant="h5" sx={{ mb: 1 }}>No orders yet</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Your purchases will be listed here.
        </Typography>
        <Button component={RouterLink} to="/" variant="contained">Start shopping</Button>
      </Card>
    );
  }

  const totalSpent = orders.reduce((sum, order) => sum + Number(order.totalPrice), 0);

  return (
    <Box>
      <Typography variant="h4">My orders</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {orders.length} order(s) · {formatPrice(totalSpent)} spent in total
      </Typography>

      {newOrderId && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Thank you! Your order #{newOrderId} was placed successfully.
        </Alert>
      )}

      <Stack spacing={3}>
        {orders.map((order) => (
          <Card
            key={order.id}
            sx={{
              p: { xs: 2, sm: 3 },
              borderColor: order.id === newOrderId ? 'primary.main' : undefined,
            }}
          >
            {/* order header: number, date and total */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1}
              sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}
            >
              <Box>
                <Typography variant="h6">Order #{order.id}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {formatDate(order.orderDate)}
                </Typography>
              </Box>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                <Chip label={`${order.items.length} product(s)`} size="small" sx={{ bgcolor: '#FCE8EE' }} />
                <Typography variant="h6" color="primary">{formatPrice(order.totalPrice)}</Typography>
              </Stack>
            </Stack>

            <Divider sx={{ my: 2 }} />

            {/* products in this order */}
            <Stack spacing={1.5}>
              {order.items.map((item) => (
                <Stack key={item.productId} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                  <Avatar
                    src={item.imageUrl}
                    variant="rounded"
                    sx={{ width: 52, height: 52, bgcolor: '#FFFFFF', border: '1px solid #F8E1E8' }}
                    slotProps={{ img: { style: { objectFit: 'contain' } } }}
                  />
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography noWrap sx={{ fontWeight: 500 }}>{item.productName}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.brand} · {item.quantity} x {formatPrice(item.unitPrice)}
                    </Typography>
                  </Box>
                  <Typography sx={{ fontWeight: 500 }}>
                    {formatPrice(Number(item.unitPrice) * item.quantity)}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}

export default Orders;