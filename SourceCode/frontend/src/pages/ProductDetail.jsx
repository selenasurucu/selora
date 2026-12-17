import { useEffect, useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  Alert, Box, Button, Card, Chip, CircularProgress, Divider, Grid,
  IconButton, Link, Snackbar, Stack, TextField, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import api, { getErrorMessage } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatDate, formatPrice } from '../utils';
import StockChip from '../components/StockChip';
import ProductCard from '../components/ProductCard';

function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [product, setProduct] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [quantity, setQuantity] = useState(1);
  const [questionText, setQuestionText] = useState('');
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState(null);

  //product and its questions are loaded together
    // product, its questions and all products (for suggestions) are loaded together
  useEffect(() => {
    // reset the page when another product is opened
    setLoading(true);
    setError('');
    setQuantity(1);
    window.scrollTo(0, 0);

    Promise.all([
      api.get(`/products/${id}`),
      api.get(`/products/${id}/questions`),
      api.get('/products'),
    ])
      .then(([productRes, questionsRes, allRes]) => {
        const current = productRes.data;
        setProduct(current);
        setQuestions(questionsRes.data);

        //same category, in stock, not the current product, max 4
        const suggestions = allRes.data
          .filter((p) => p.category === current.category && p.id !== current.id && p.stock > 0)
          .slice(0, 4);
        setRelated(suggestions);
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

    function handleAddToCart() {
    const added = addToCart(product, quantity);

    if (added === 0) {
      setMessage({ type: 'warning', text: `No more stock available. All ${product.stock} are already in your cart.`, showCartLink: true });
    } else if (added < quantity) {
      // only some of them could be added
      setMessage({ type: 'info', text: `Only ${added} more could be added because of the stock limit.`, showCartLink: true });
    } else {
      setMessage({ type: 'success', text: `${added} x ${product.name} added to cart`, showCartLink: true });
    }
  }
  
  //used by the suggested product cards
  function handleRelatedAdded(item, added) {
    if (added === 0) {
      setMessage({ type: 'warning', text: `No more stock for ${item.name}. All ${item.stock} are already in your cart.`, showCartLink: true });
    } else {
      setMessage({ type: 'success', text: `${item.name} added to cart`, showCartLink: true });
    }
  }

  async function handleAsk(e) {
    e.preventDefault();
    setSending(true);
    try {
      const res = await api.post(`/products/${id}/questions`, { questionText });
      //new question is shown at the top of the list
      setQuestions([res.data, ...questions]);
      setQuestionText('');
      setMessage({ type: 'success', text: 'Your question was sent. Our team will answer soon.' });
    } catch (err) {
      setMessage({ type: 'error', text: getErrorMessage(err) });
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box>
        <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        <Button component={RouterLink} to="/" startIcon={<ArrowBackIcon />}>Back to products</Button>
      </Box>
    );
  }

  const outOfStock = product.stock === 0;

  return (
    <Box>
      <Button component={RouterLink} to="/" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
        Back to products
      </Button>

      <Grid container spacing={4}>
        {/*product image*/}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            sx={{
              aspectRatio: '1',
              p: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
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
          </Card>
        </Grid>

        {/*product info*/}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="overline" color="primary">{product.brand}</Typography>
          <Typography variant="h4" sx={{ mb: 1 }}>{product.name}</Typography>
          <Chip label={product.category} size="small" sx={{ mb: 2, bgcolor: '#FCE8EE' }} />

          <Typography variant="h4" color="primary" sx={{ mb: 1 }}>
            {formatPrice(product.price)}
          </Typography>
          <StockChip stock={product.stock} />

          {product.description && (
            <Typography color="text.secondary" sx={{ mt: 3, lineHeight: 1.8 }}>
              {product.description}
            </Typography>
          )}

          <Divider sx={{ my: 3 }} />

          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <Stack
              direction="row"
              sx={{ alignItems: 'center', border: '1px solid #F3C6D3', borderRadius: 999 }}
            >
              <IconButton onClick={() => setQuantity(quantity - 1)} disabled={quantity <= 1 || outOfStock}>
                <RemoveIcon />
              </IconButton>
              <Typography sx={{ minWidth: 32, textAlign: 'center' }}>{outOfStock ? 0 : quantity}</Typography>
              <IconButton onClick={() => setQuantity(quantity + 1)} disabled={quantity >= product.stock}>
                <AddIcon />
              </IconButton>
            </Stack>

            <Button variant="contained" size="large" onClick={handleAddToCart} disabled={outOfStock}>
              {outOfStock ? 'Out of stock' : 'Add to cart'}
            </Button>
          </Stack>
        </Grid>
      </Grid>

      {/*questions and answers*/}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Questions about this product ({questions.length})
        </Typography>

        {user ? (
          <Card component="form" onSubmit={handleAsk} sx={{ p: 2.5, mb: 3 }}>
            <TextField
              placeholder="Ask something about this product..."
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              multiline
              rows={2}
              fullWidth
              slotProps={{ htmlInput: { maxLength: 1000 } }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1.5 }}>
              <Button type="submit" variant="contained" disabled={sending || !questionText.trim()}>
                {sending ? 'Sending...' : 'Ask question'}
              </Button>
            </Box>
          </Card>
        ) : (
          <Alert severity="info" sx={{ mb: 3 }}>
            Please{' '}
            <Link component={RouterLink} to="/login" state={{ from: location.pathname }}>
              sign in
            </Link>{' '}
            to ask a question.
          </Alert>
        )}

        {questions.length === 0 && (
          <Typography color="text.secondary">No questions yet. Be the first to ask!</Typography>
        )}

        <Stack spacing={2}>
          {questions.map((q) => (
            <Card key={q.id} sx={{ p: 2.5 }}>
              <Typography sx={{ fontWeight: 500 }}>{q.questionText}</Typography>
              <Typography variant="caption" color="text.secondary">
                {q.userName || 'Customer'} · {formatDate(q.askedAt)}
              </Typography>

              {q.answerText ? (
                <Box
                  sx={{
                    mt: 1.5,
                    p: 1.5,
                    bgcolor: '#FFF7F9',
                    borderLeft: '3px solid',
                    borderColor: 'primary.main',
                    borderRadius: 1,
                  }}
                >
                  <Typography variant="caption" color="primary" sx={{ fontWeight: 600 }}>Selora team</Typography>
                  <Typography variant="body2">{q.answerText}</Typography>
                </Box>
              ) : (
                <Box sx={{ mt: 1.5 }}>
                  <Chip label="Waiting for an answer" size="small" variant="outlined" />
                </Box>
              )}
            </Card>
          ))}
        </Stack>
      </Box>
      {/*suggested products from the same category*/}
      {related.length > 0 && (
        <Box sx={{ mt: 6 }}>
          <Typography variant="h5" sx={{ mb: 0.5 }}>You may also like</Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            More {product.category.toLowerCase()} products from our brands
          </Typography>
          <Grid container spacing={3}>
            {related.map((item) => (
              <Grid key={item.id} size={{ xs: 12, sm: 6, md: 3 }}>
                <ProductCard product={item} onAdded={handleRelatedAdded} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      <Snackbar
        open={Boolean(message)}
        autoHideDuration={3000}
        onClose={() => setMessage(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={message?.type || 'success'}
          variant="filled"
          onClose={() => setMessage(null)}
          action={
            message?.showCartLink && (
              <Button color="inherit" size="small" onClick={() => navigate('/cart')}>
                View cart
              </Button>
            )
          }
        >
          {message?.text}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default ProductDetail;