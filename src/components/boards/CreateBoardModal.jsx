import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from '@mui/material';
import { useState } from 'react';
import { createBoard } from '../../api/trello';

const CreateBoardModal = ({ open, onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  // creating new board
  const handleCreate = async () => {
    if (!name.trim()) return;

    try {
      setLoading(true);
      const board = await createBoard(name.trim());
      onCreate(board);
      setName('');
      onClose();
    } catch (error) {
      if (error.name === 'CanceledError') {
        return;
      }
      console.error('Error creating board:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Create board</DialogTitle>

      <DialogContent>
        <TextField
          autoFocus
          fullWidth
          label='Title'
          value={name}
          onChange={(e) => setName(e.target.value)}
          margin='dense'
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant='contained'
          onClick={handleCreate}
          disabled={!name.trim() || loading}
        >
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateBoardModal;