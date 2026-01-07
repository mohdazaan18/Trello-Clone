import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import { GoPlus } from "react-icons/go";
import { createCard, getCardsForEachList } from '../api/trello';
import { useEffect, useState } from 'react';
import CheckItems from './CheckItems';
import CardModal from './CardModal';

const ListItem = ( {list} ) => {
    const {id, name} = list;
    const [checkItems, setCheckItems] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [title, setTitle] = useState("");
    const [selectedCard, setSelectedCard] = useState(null);

    useEffect(() => {
      async function fetchData(){
        const data = await getCardsForEachList(id);
        setCheckItems(data);
      }
    fetchData();
    },[id]);
    
    function handleToggle(cardId) {
      setCheckItems((prev) =>
        prev.map((item) =>
          item.id === cardId
            ? { ...item, dueComplete: !item.dueComplete }
            : item
        )
      );
    }

    const submitCard = async () => {
      try {
        const newCard = await createCard(id, title);
        setCheckItems(prev => [...prev, newCard]);
        setTitle("");
        setIsAdding(false);
      } catch {
        console.log("Failed to create card");
      }
    };

    const cancelAdd = () => {
      setTitle("");
      setIsAdding(false);
    };


    function openModal(card) {
      setSelectedCard(card);
    }

    function closeModal() {
      setSelectedCard(null);
    }
        

    return (
      <Card variant="elevation" elevation={0}
        sx={{
            borderRadius: 2,
            overflow: "hidden",
            border: "none",
            backgroundColor: "transparent",
        }} 
        className='w-68 rounded-lg bg-list shrink-0'>
        <CardActionArea disableRipple >
          <CardContent className='w-full rounded-lg bg-list shrink-0 flex flex-col gap-2'>
            <Typography gutterBottom variant="p" component="div" className='text-base font-semibold text-foreground px-1'>
              {name}
            </Typography>
            <div className='-ml-1 w-full'>
              {checkItems.map(item => <CheckItems key={item.id} item={item} onToggle={handleToggle} onOpen={openModal}/>)}
              {selectedCard && (
                <CardModal
                  open={Boolean(selectedCard)}
                  card={selectedCard}
                  onClose={closeModal}
                />
              )}
            </div>
            { isAdding ?
            (
              <div 
                className="flex flex-col gap-2 w-full"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setIsAdding(false);
                }}
              >
                <input
                  autoFocus
                  value={title}
                  placeholder="Card Name"
                  className="-ml-1 w-full rounded px-2 py-1 outline-none bg-background text-foreground"
                  onChange={(e) => setTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submitCard();
                    if (e.key === "Escape") cancelAdd();
                  }}
                />

                <button
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={submitCard}
                  className="self-start rounded bg-foreground text-black text-sm font-semibold px-3 py-1"
                >
                  Add
                </button>
              </div>
            )
            : 
            (<button 
                className='-ml-1 w-full rounded-lg px-2 py-2 outline-none hover:bg-[#26271e] flex justify-start items-start gap-3'
                onClick={() => setIsAdding(true)}
              >
              <GoPlus className='text-foreground text-lg opacity-90' />
              <span className='text-foreground text-sm font-semibold opacity-90'>
                Add a Card
              </span>
            </button>)
            }
          </CardContent>
        </CardActionArea>
    </Card>
  );
}


export default ListItem
