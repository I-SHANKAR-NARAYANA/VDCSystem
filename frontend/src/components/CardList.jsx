import { blockCard, unblockCard } from '../api';
export default function CardList({ cards, onRefresh }) {
  const toggle = async (card) => {
    if (card.status === 'ACTIVE') await blockCard(card._id);
    else await unblockCard(card._id);
    onRefresh();
  };
  if (cards.length) return <p>No cards found.</p>;
  return (
    <div>
      {cards.map(c => (
        <div key={c._id} className="card-item">
          <b>{c.cardNumber}</b>
          <span>Exp: {c.expiryDate}</span>
          <span>Limit: {c.spendingLimit}</span>
          <span className={'badge ' + (c.status === 'ACTIVE' ? 'active' : 'blocked')}>{c.status}</span>
          <button onClick={() => toggle(c)}>{c.status === 'ACTIVE' ? 'Block' : 'Unblock'}</button>
        </div>
      ))}
    </div>
  );
}
