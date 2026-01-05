import React, { useState } from 'react';
import {
  Paper,
  Box,
  Typography,
  Button,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
} from '@mui/material';
import {
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  SelectAll as SelectAllIcon,
  ClearAll as ClearAllIcon,
} from '@mui/icons-material';
import { useSelectedAdsStore } from '@/store';
import { adsApi } from '@/api';
import type { Advertisement, RejectionReason } from '@/types';

interface BulkActionsProps {
  ads: Advertisement[];
  onActionComplete: () => void;
}

const rejectionReasons: RejectionReason[] = [
  'Запрещенный товар',
  'Неверная категория',
  'Некорректное описание',
  'Проблемы с фото',
  'Подозрение на мошенничество',
  'Другое',
];

const BulkActions: React.FC<BulkActionsProps> = ({ ads, onActionComplete }) => {
  const { selectedIds, selectAll, clearSelection } = useSelectedAdsStore();
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedReason, setSelectedReason] = useState<RejectionReason>('Другое');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const allSelected = ads.length > 0 && selectedIds.length === ads.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < ads.length;

  const handleSelectAll = () => {
    if (allSelected) {
      clearSelection();
    } else {
      selectAll(ads.map((ad) => ad.id));
    }
  };

  const handleBulkApprove = async () => {
    setLoading(true);
    try {
      await Promise.all(selectedIds.map((id) => adsApi.approveAd(id)));
      clearSelection();
      onActionComplete();
    } catch (error) {
      console.error('Ошибка при массовом одобрении:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBulkReject = async () => {
    setLoading(true);
    try {
      await Promise.all(
        selectedIds.map((id) => adsApi.rejectAd(id, selectedReason, comment))
      );
      clearSelection();
      setRejectDialogOpen(false);
      setComment('');
      onActionComplete();
    } catch (error) {
      console.error('Ошибка при массовом отклонении:', error);
    } finally {
      setLoading(false);
    }
  };

  if (selectedIds.length === 0) {
    return null;
  }

  return (
    <>
      <Paper
        sx={{
          p: 2,
          mb: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          bgcolor: 'primary.light',
          color: 'primary.contrastText',
        }}
      >
        <Checkbox
          checked={allSelected}
          indeterminate={someSelected}
          onChange={handleSelectAll}
          sx={{ color: 'inherit', '&.Mui-checked': { color: 'inherit' } }}
        />

        <Typography sx={{ flexGrow: 1 }}>
          Выбрано: {selectedIds.length} объявлений
        </Typography>

        <Button
          variant="contained"
          color="success"
          startIcon={<ApproveIcon />}
          onClick={handleBulkApprove}
          disabled={loading}
        >
          Одобрить все
        </Button>

        <Button
          variant="contained"
          color="error"
          startIcon={<RejectIcon />}
          onClick={() => setRejectDialogOpen(true)}
          disabled={loading}
        >
          Отклонить все
        </Button>

        <Button
          variant="outlined"
          startIcon={<ClearAllIcon />}
          onClick={clearSelection}
          sx={{ color: 'inherit', borderColor: 'inherit' }}
        >
          Снять выделение
        </Button>
      </Paper>

      {/* Диалог отклонения */}
      <Dialog open={rejectDialogOpen} onClose={() => setRejectDialogOpen(false)}>
        <DialogTitle>Массовое отклонение объявлений</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Будет отклонено {selectedIds.length} объявлений
          </Typography>

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Причина отклонения</InputLabel>
            <Select
              value={selectedReason}
              onChange={(e) => setSelectedReason(e.target.value as RejectionReason)}
              label="Причина отклонения"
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
            rows={3}
            label="Комментарий (необязательно)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRejectDialogOpen(false)}>Отмена</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleBulkReject}
            disabled={loading}
          >
            Отклонить
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default BulkActions;