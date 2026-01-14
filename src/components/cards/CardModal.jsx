import { Dialog, IconButton } from "@mui/material";
import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import {
  getChecklistsForCard,
  createChecklist,
  addChecklistItem,
  updateChecklistItem,
} from "../../api/trello";

const CardModal = ({ open, onClose, card }) => {
  const [lists, setLists] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [itemText, setItemText] = useState({});

  // show checklists for each card
  useEffect(() => {
    if (open && card?.id) {
      getChecklistsForCard(card.id).then(data => setLists(data));
    }
  }, [open, card?.id]);

  // create checklist for each card
  const onAddList = async () => {
    if (!newTitle.trim()) return;
    const res = await createChecklist(card.id, newTitle);
    setLists([...lists, { ...res, checkItems: [] }]);
    setNewTitle("");
  };

  // adding checklist item
  const onAddItem = async (listId) => {
    const text = itemText[listId];
    if (!text?.trim()) return;

    const newItem = await addChecklistItem(listId, text);

    setLists(lists.map(l => 
      l.id === listId ? { ...l, checkItems: [...(l.checkItems || []), newItem] } : l
    ));
    
    setItemText({ ...itemText, [listId]: "" });
  };

  // checklist item completion state
  const onToggle = async (listId, item) => {
    const next = item.state === "complete" ? "incomplete" : "complete";
    await updateChecklistItem(card.id, listId, item.id, next);

    setLists(lists.map(l => {
      if (l.id !== listId) return l;
      return {
        ...l,
        checkItems: l.checkItems.map(i => i.id === item.id ? { ...i, state: next } : i)
      };
    }));
  };

  return (
    <Dialog open={open} onClose={onClose} 
    slotProps={{
        paper: {
        style: { 
            backgroundColor: '#242528',
            borderRadius: '12px', 
            color:"#CECFD2"
        }
        }
    }}>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-foreground">{card?.name}</h2>
          <IconButton onClick={onClose}><IoClose className="text-foreground"/></IconButton>
        </div>

        <div className="mb-8 flex gap-2">
          <input 
            className="flex-1 bg-slate-100 border-none p-2 text-background rounded outline-none placeholder:text-background"
            placeholder="Add Checklist"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
          />
          <button onClick={onAddList} className="bg-background text-white px-4 py-2 rounded font-medium">
            Add
          </button>
        </div>

        <div className="space-y-8">
          {lists.map(list => (
            <div key={list.id}>
              <h3 className="font-semibold text-foreground mb-3 border-b pb-1">{list.name}</h3>
              
              <div className="space-y-2 mb-4">
                {list.checkItems?.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <input 
                      type="checkbox" 
                      className="h-4 w-4 text-background"
                      checked={item.state === "complete"}
                      onChange={() => onToggle(list.id, item)}
                    />
                    <span className={item.state === "complete" ? "line-through text-foreground/50" : "text-foreground/50"}>
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input 
                  className="flex-1 text-sm text-foreground border-boutline-none py-1 outline-none"
                  placeholder="Add an item..."
                  value={itemText[list.id] || ""}
                  onChange={e => setItemText({...itemText, [list.id]: e.target.value})}
                  onKeyDown={e => e.key === 'Enter' && onAddItem(list.id)}
                />
                <button onClick={() => onAddItem(list.id)} className="text-sm font-bold">
                    Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Dialog>
  );
};

export default CardModal;