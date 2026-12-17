import { useCallback, useEffect, useState } from 'react';
import { Alert, Badge, Box, Card, Snackbar, Tab, Tabs, Typography } from '@mui/material';
import api from '../api';
import AddProductTab from '../components/admin/AddProductTab';
import StockTab from '../components/admin/StockTab';
import QuestionsTab from '../components/admin/QuestionsTab';

function Admin() {
  const [tab, setTab] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [message, setMessage] = useState(null);

  //shows a small message at the bottom of the page
  const notify = useCallback((text, type = 'success') => {
    setMessage({ text, type });
  }, []);

  //number of unanswered questions for the tab badge
  useEffect(() => {
    api.get('/admin/questions')
      .then((res) => setPendingCount(res.data.filter((q) => !q.answerText).length))
      .catch(() => setPendingCount(0));
  }, []);

  return (
    <Box>
      <Typography variant="h4">Admin panel</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Manage products, stock and customer questions
      </Typography>

      <Card>
        <Tabs
          value={tab}
          onChange={(e, value) => setTab(value)}
          variant="scrollable"
          sx={{ px: 2, borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Add product" />
          <Tab label="Stock" />
          <Tab
            label={
              <Badge badgeContent={pendingCount} color="primary" sx={{ pr: 1.5 }}>
                Questions
              </Badge>
            }
          />
        </Tabs>

        <Box sx={{ p: 3 }}>
          {tab === 0 && <AddProductTab notify={notify} />}
          {tab === 1 && <StockTab notify={notify} />}
          {tab === 2 && <QuestionsTab notify={notify} onPendingChange={setPendingCount} />}
        </Box>
      </Card>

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

export default Admin;