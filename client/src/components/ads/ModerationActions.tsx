import React, { useState } from 'react';
import {
  Paper,
  Typography,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Divider,
  Chip,
  Alert,
} from '@mui/material';
import {
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Edit as ChangesIcon,
} from '@mui/icons-material';
import { adsApi } from '@/api';
import type { Advertisement, RejectionReason } from '@/types';

interface ModerationActionsProps {
  ad: Advertisement;
  onActionComplete: (updatedAd: Advertisement) => void;
}

const rejectionReasons: RejectionReason[] = [
  'Запрещенный товар',
  'Неверная категория',
  'Некорректное описание',
  'Проблемы с фото',
  'Подозрение на мошенничество',
  'Другое',
];

const ModerationActions: React.FC<ModerationActionsProps> = ({ ad, onActionComplete }) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState<'reject' | 'requestChanges'>('reject');
  const [selectedReason, setSelectedReason] = useState<RejectionReason>('Другое');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleApprove = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await adsApi.approveAd(ad.id);
      setSuccess('Объявление успешно одобрено!');
      onActionComplete(response.ad);
    } catch (err) {
      setError('Ошибка при одобрении объявления');
    } finally {
      setLoading(false);
    }
  };

  const openRejectDialog = () => {
    setDialogType('reject');
    setDialogOpen(true);
  };

  const openChangesDialog = () => {
    setDialogType('requestChanges');
    setDialogOpen(true);
  };

  const handleDialogSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      let response;
      if (dialogType === 'reject') {
        response = await adsApi.rejectAd(ad.id, selectedReason, comment);
        setSuccess('Объявление отклонено');
      } else {
        response = await adsApi.requestChanges(ad.id, selectedReason, comment);
        setSuccess('Объявление отправлено на доработку');
      }
      setDialogOpen(false);
      setComment('');
      onActionComplete(response.ad);
    } catch (err) {
      setError('Ошибка при выполнении действия');
    } finally {
      setLoading(false);
    }
  };

  const statusColors = {
    pending: 'warning',
    approved: 'success',
    rejected: 'error',
    draft: 'default',
  } as const;

  const statusLabels = {
    pending: 'На модерации',
    approved: 'Одобрено',
    rejected: 'Отклонено',
    draft: 'Черновик',
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Действия модератора
      </Typography>
      <Divider sx={{ mb: 2 }} />

      {/* Текущий статус */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Текущий статус:
        </Typography>
        <Chip
          label={statusLabels[ad.status]}
          color={statusColors[ad.status]}
          size="medium"
        />
      </Box>

      {/* Сообщения */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess(null)}>
          {success}
        </Alert>
      )}

      {/* Кнопки действий */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Button
          variant="contained"
          color="success"
          size="large"
          fullWidth
          startIcon={<ApproveIcon />}
          onClick={handleApprove}
          disabled={loading || ad.status === 'approved'}
        >
          Одобрить
        </Button>

        <Button
          variant="contained"
          color="error"
          size="large"
          fullWidth
          startIcon={<RejectIcon />}
          onClick={openRejectDialog}
          disabled={loading || ad.status === 'rejected'}
        >
          Отклонить
        </Button>

        <Button
          variant="contained"
          color="warning"
          size="large"
          fullWidth
          startIcon={<ChangesIcon />}
          onClick={openChangesDialog}
          disabled={loading}
        >
          Вернуть на доработку
        </Button>
      </Box>

      {/* Подсказка по горячим клавишам */}
      <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
        <Typography variant="caption" color="text.secondary">
          Горячие клавиши:
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, mt: 1, flexWrap: 'wrap' }}>
          <Chip label="A — Одобрить" size="small" variant="outlined" />
          <Chip label="D — Отклонить" size="small" variant="outlined" />
          <Chip label="← → — Навигация" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Диалог отклонения / доработки */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {dialogType === 'reject' ? 'Отклонение объявления' : 'Вернуть на доработку'}
        </DialogTitle>
        <DialogContent>
          <FormControl fullWidth sx={{ mt: 2, mb: 2 }}>
            <InputLabel>Причина *</InputLabel>
            <Select
              value={selectedReason}
              onChange={(e) => setSelectedReason(e.target.value as RejectionReason)}
              label="Причина *"
            >
              {rejectionReasons.map((reason) => (
                <MenuItem key={reason} value={reason}>
                  {reason}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Комментарий"
            placeholder="Дополнительные пояснения для продавца..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Отмена</Button>
          <Button
            variant="contained"
            color={dialogType === 'reject' ? 'error' : 'warning'}
            onClick={handleDialogSubmit}
            disabled={loading}
          >
            {dialogType === 'reject' ? 'Отклонить' : 'На доработку'}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default ModerationActions;