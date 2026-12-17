import { useEffect, useState } from 'react';
import {
  Alert, Box, Button, Chip, CircularProgress, Grid, InputAdornment,
  MenuItem, Snackbar, Stack, TextField, Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import api, { getErrorMessage } from '../api';
import { CATEGORIES } from '../utils';
import ProductCard from '../components/ProductCard';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  //filter values
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [brand, setBrand] = useState('All');

    const [message, setMessage] = useState(null);

  //success if the product was added, warning if stock limit is reached
  function handleAdded(product, added) {
    if (added === 0) {
      setMessage({ type: 'warning', text: `No more stock for ${product.name}. All ${product.stock} are already in your cart.` });
    } else {
      setMessage({ type: 'success', text: `${product.name} added to cart` });
    }
  }

  useEffect(() => {
    api.get('/products')
      .then((res) => setProducts(res.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  //brand list is created from the products, sorted a-z
  const brands = [...new Set(products.map((p) => p.brand))].sort();

  //all filters are applied together
  const filtered = products.filter((p) => {
    const text = search.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(text) || p.brand.toLowerCase().includes(text);
    const matchesCategory = category === 'All' || p.category === category;
    const matchesBrand = brand === 'All' || p.brand === brand;
    return matchesSearch && matchesCategory && matchesBrand;
  });

  function clearFilters() {
    setSearch('');
    setCategory('All');
    setBrand('All');
  }

  return (
    <Box>
      {/*hero banner*/}
      <Box
        sx={{
          mb: 4,
          px: { xs: 3, md: 6 },
          py: { xs: 4, md: 6 },
          borderRadius: 5,
          background: 'linear-gradient(120deg, #FCE8EE 0%, #F8D7E1 50%, #FFF7F9 100%)',
        }}
      >
        <Typography variant="overline" color="primary">Local and global brands</Typography>
        <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', mb: 1, fontSize: { xs: 32, md: 46 } }}>
          Your favorite beauty brands in one place
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 520 }}>
          Discover makeup, skin care, hair care and perfume from the brands sold in Türkiye.
        </Typography>
      </Box>

      {/*filters*/}
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 2 }}>
        <TextField
          placeholder="Search product or brand"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          sx={{ flexGrow: 1, bgcolor: 'background.paper' }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          select
          label="Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          size="small"
          sx={{ minWidth: 200, bgcolor: 'background.paper' }}
        >
          <MenuItem value="All">All brands</MenuItem>
          {brands.map((b) => (
            <MenuItem key={b} value={b}>{b}</MenuItem>
          ))}
        </TextField>
      </Stack>

      <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap', rowGap: 1 }}>
        {['All', ...CATEGORIES].map((c) => (
          <Chip
            key={c}
            label={c}
            onClick={() => setCategory(c)}
            color={category === c ? 'primary' : 'default'}
            variant={category === c ? 'filled' : 'outlined'}
          />
        ))}
      </Stack>

      {/*product list*/}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {filtered.length} product(s)
          </Typography>

          {filtered.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 6 }}>
              <Typography color="text.secondary" sx={{ mb: 2 }}>No products match your filters.</Typography>
              <Button variant="outlined" onClick={clearFilters}>Clear filters</Button>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {filtered.map((product) => (
                <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                 <ProductCard product={product} onAdded={handleAdded} />
                </Grid>
              ))}
            </Grid>
          )}
        </>
      )}

    <Snackbar
        open={Boolean(message)}
        autoHideDuration={3000}
        onClose={() => setMessage(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={message?.type || 'success'} variant="filled" onClose={() => setMessage(null)}>
          {message?.text}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Home;