import { useState } from 'react';
import { createTransaction } from '../api';
export default function CreateTransactionForm({ cards, onCreated }) {
  const [form, setForm] = useState({ cardId: '', amount: '', merchant: '' });
  const [msg, setMsg] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await createTransaction(form);
    setMsg(res.status === 'SUCCESS' ? 'Transaction successful (res.message || 'Failed'));
    onCreated();
  };
  return (
    <form onSubmit={handleSubmit} className="inline-form">
      <select value={form.cardId} onChange={e => setForm({ ...form, cardId: e.target.value })}>
        <option value="">Select Card</option>
        {cards.map(c => <option key={c._id} value={c._id}>{c.cardNumber} ({c.status})</option>)}
      </select>
      <input placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
      <input placeholder="Merchant" value={form.merchant} onChange={e => setForm({ ...form, merchant: e.target.value })} />
      <button type="submit">Pay</button>
      {msg && <span>{msg}</span>}
    </form>
  );
}
