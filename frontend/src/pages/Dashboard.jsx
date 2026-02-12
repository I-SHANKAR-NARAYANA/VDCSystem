import { useState, useEffect } from 'react';
import { getCards, getTransactions } from '../api';
import CardList from '../components/CardList';
import TransactionList from '../components/TransactionList';
import CreateCardForm from '../components/CreateCardForm';
import CreateTransactionForm from '../components/CreateTransactionForm';

export default function Dashboard({ user, onLogout }) {
  const [cards, setCards] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [tab, setTab] = useState('cards');
  const loadCards = async () => setCards(await getCards());
  const loadTransactions = async () => setTransactions(await getTransactions());
  useEffect(() => { loadCards(); loadTransactions(); }, []);
  return (
    <div className="dashboard">
      <header>
        <h1>Virtual Debit Card System</h1>
        <div><span>Welcome, {user.name}</span><button onClick={onLogout}>Logout</button></div>
      </header>
      <nav>
        <button onClick={() => setTab('cards')} className={tab === 'cards' ? 'active' : ''}>Cards</button>
        <button onClick={() => setTab('transactions')} className={tab === 'transactions' ? 'active' : ''}>Transactions</button>
      </nav>
      <main>
        {tab === 'cards' && <div><h3>Your Virtual Cards</h3><CreateCardForm onCreated={loadCards} /><CardList cards={cards} onRefresh={loadCards} /></div>}
        {tab === 'transactions' && <div><h3>New Transaction</h3><CreateTransactionForm cards={cards} onCreated={loadTransactions} /><h3>Transaction History</h3><TransactionList transactions={transactions} /></div>}
      </main>
    </div>
  );
}
