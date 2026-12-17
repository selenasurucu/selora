import { useEffect, useState } from 'react';
import {
  Avatar, Box, Button, CircularProgress, Stack, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import api, { getErrorMessage } from '../../api';
import StockChip from '../StockChip';

function StockTab({ notify }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  //new stock values typed by the admin, key is product id
  const [edits, setEdits] = useState({});

  useEffect(() => {
    api.get('/products')
      .then((res) => setProducts(res.data))
      .catch((err) => notify(getErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  async function saveStock(product) {
    try {
      const res = await api.put(`/admin/products/${product.id}/stock`, {
        stock: Number(edits[product.id]),
      });
      setProducts(products.map((p) => (p.id === product.id ? res.data : p)));
      setEdits({ ...edits, [product.id]: '' });
      notify(`Stock of ${product.name} updated`);
    } catch (err) {
      notify(getErrorMessage(err), 'error');
    }
  }

  if (loading) {
    return <CircularProgress />;
  }

  if (products.length === 0) {
    return <Typography color="text.secondary">No products yet. Add one from the first tab.</Typography>;
  }

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Current stock</TableCell>
            <TableCell>New stock</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id} hover>
              <TableCell>
                 <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                  <Avatar src={p.imageUrl} variant="rounded" sx={{ bgcolor: '#FCE8EE' }} />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{p.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{p.brand}</Typography>
                  </Box>
                </Stack>
              </TableCell>
              <TableCell>{p.category}</TableCell>
              <TableCell>
                <StockChip stock={p.stock} />
              </TableCell>
              <TableCell>
                <TextField
                  size="small"
                  type="number"
                  value={edits[p.id] ?? ''}
                  onChange={(e) => setEdits({ ...edits, [p.id]: e.target.value })}
                  slotProps={{ htmlInput: { min: 0 } }}
                  sx={{ width: 100 }}
                />
              </TableCell>
              <TableCell align="right">
                <Button size="small" variant="outlined" onClick={() => saveStock(p)} disabled={!edits[p.id]}>
                  Save
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default StockTab;