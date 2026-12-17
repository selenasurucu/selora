import { useState } from 'react';
import { Box, Button, Grid, MenuItem, TextField, Typography } from '@mui/material';
import api, { getErrorMessage } from '../../api';
import { CATEGORIES } from '../../utils';

const emptyForm = {
  name: '',
  brand: '',
  category: '',
  price: '',
  stock: '',
  imageUrl: '',
  description: '',
};

function AddProductTab({ notify }) {
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  //one change handler for all inputs, uses the input name
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/admin/products', {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      notify(`${form.name} was added`);
      setForm(emptyForm);
    } catch (err) {
      notify(getErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Grid container spacing={4}>
      <Grid size={{ xs: 12, md: 8 }}>
        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField name="name" label="Product name" value={form.name} onChange={handleChange} required fullWidth />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField name="brand" label="Brand" value={form.brand} onChange={handleChange} required fullWidth />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField select name="category" label="Category" value={form.category} onChange={handleChange} required fullWidth>
                {CATEGORIES.map((c) => (
                  <MenuItem key={c} value={c}>{c}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 6, sm: 4 }}>
              <TextField
                name="price"
                label="Price (₺)"
                type="number"
                value={form.price}
                onChange={handleChange}
                slotProps={{ htmlInput: { min: 0.01, step: 0.01 } }}
                required
                fullWidth
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 4 }}>
              <TextField
                name="stock"
                label="Stock"
                type="number"
                value={form.stock}
                onChange={handleChange}
                slotProps={{ htmlInput: { min: 0 } }}
                required
                fullWidth
              />
            </Grid>
            <Grid size={12}>
              <TextField
                name="imageUrl"
                label="Image URL"
                value={form.imageUrl}
                onChange={handleChange}
                helperText="Paste the link of the product photo"
                fullWidth
              />
            </Grid>
            <Grid size={12}>
              <TextField
                name="description"
                label="Description"
                value={form.description}
                onChange={handleChange}
                multiline
                rows={3}
                fullWidth
              />
            </Grid>
            <Grid size={12}>
              <Button type="submit" variant="contained" size="large" disabled={saving}>
                {saving ? 'Saving...' : 'Add product'}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Grid>

      {/*live preview of the product image*/}
      <Grid size={{ xs: 12, md: 4 }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
          Image preview
        </Typography>
        <Box
          sx={{
            aspectRatio: '1',
            borderRadius: 3,
            bgcolor: '#FCE8EE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {form.imageUrl ? (
            <Box component="img" src={form.imageUrl} alt="preview" sx={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          ) : (
            <Typography variant="body2" color="text.secondary">No image yet</Typography>
          )}
        </Box>
      </Grid>
    </Grid>
  );
}

export default AddProductTab;