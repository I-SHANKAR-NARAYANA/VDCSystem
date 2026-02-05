import { useState } from 'react';
import { createCard } from '../api';
export default function CreateCardForm({ onCreated }) {
  const [limit, setLimit] = useState(10000);
  const [msg, setMsg] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await createCard({ spendingLimit: limit });
    if (res.cardNumber) { setMsg('Card created: ' + res.cardNumber); onCreated(); }
    else setMsg(res.message || 'Failed');
  };
  return (
    <form onSubmit={handleSubmit} className="inline-form">
      <input type="number" value={limit} onChange={e => setLimit(e.target.value)} placeholder="Spending Limit" />
      <button type="submit">Create Card</button>
      {msg && <span>{msg}</span>}
    </form>
  );
}
