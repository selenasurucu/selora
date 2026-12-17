import { useEffect, useState } from 'react';
import {
  Box, Button, Card, CircularProgress, FormControlLabel, Stack, Switch, TextField, Typography,
} from '@mui/material';
import api, { getErrorMessage } from '../../api';
import { formatDate } from '../../utils';

function QuestionsTab({ notify, onPendingChange }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  //answers typed by the admin, key is question id
  const [answers, setAnswers] = useState({});
  const [showAnswered, setShowAnswered] = useState(false);

  useEffect(() => {
    api.get('/admin/questions')
      .then((res) => setQuestions(res.data))
      .catch((err) => notify(getErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  //update the number on the tab when questions change
  useEffect(() => {
    onPendingChange(questions.filter((q) => !q.answerText).length);
  }, [questions, onPendingChange]);

  async function sendAnswer(question) {
    try {
      const res = await api.put(`/admin/questions/${question.id}/answer`, {
        answerText: answers[question.id],
      });
      setQuestions(questions.map((q) => (q.id === question.id ? res.data : q)));
      setAnswers({ ...answers, [question.id]: '' });
      notify('Answer sent');
    } catch (err) {
      notify(getErrorMessage(err), 'error');
    }
  }

  if (loading) {
    return <CircularProgress />;
  }

  const visible = showAnswered ? questions : questions.filter((q) => !q.answerText);

  return (
    <Box>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography color="text.secondary">
          {questions.filter((q) => !q.answerText).length} question(s) waiting for an answer
        </Typography>
        <FormControlLabel
          control={<Switch checked={showAnswered} onChange={(e) => setShowAnswered(e.target.checked)} />}
          label="Show answered"
        />
      </Stack>

      {visible.length === 0 && (
        <Typography color="text.secondary">No questions to show.</Typography>
      )}

      <Stack spacing={2}>
        {visible.map((q) => (
          <Card key={q.id} sx={{ p: 2.5 }}>
            <Typography variant="subtitle2" color="primary">{q.productName}</Typography>
            <Typography variant="caption" color="text.secondary">
              Asked by {q.userName || 'a customer'} · {formatDate(q.askedAt)}
            </Typography>
            <Typography sx={{ mt: 1 }}>{q.questionText}</Typography>

            {q.answerText ? (
              <Box sx={{ mt: 2, p: 1.5, bgcolor: '#FFF7F9', borderLeft: '3px solid', borderColor: 'primary.main', borderRadius: 1 }}>
                <Typography variant="caption" color="text.secondary">Your answer</Typography>
                <Typography variant="body2">{q.answerText}</Typography>
              </Box>
            ) : (
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 2 }}>
                <TextField
                  size="small"
                  placeholder="Write your answer..."
                  value={answers[q.id] ?? ''}
                  onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                  fullWidth
                />
                <Button variant="contained" onClick={() => sendAnswer(q)} disabled={!answers[q.id]?.trim()}>
                  Send answer
                </Button>
              </Stack>
            )}
          </Card>
        ))}
      </Stack>
    </Box>
  );
}

export default QuestionsTab;