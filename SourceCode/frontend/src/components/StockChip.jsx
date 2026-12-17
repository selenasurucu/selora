import { Chip } from '@mui/material';

//shows stock status with a color
function StockChip({ stock }) {
  if (stock === 0) {
    return <Chip label="Out of stock" size="small" color="error" variant="outlined" />;
  }
  if (stock <= 5) {
    return <Chip label={`Only ${stock} left`} size="small" color="warning" variant="outlined" />;
  }
  return <Chip label={`${stock} in stock`} size="small" color="success" variant="outlined" />;
}

export default StockChip;