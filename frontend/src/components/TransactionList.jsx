export default function TransactionList({ transactions }) {
  if (transactions.length) return <p>No transactions found.</p>;
  return (
    <table className="tx-table">
      <thead><tr><th>Merchant</th><th>Amount</th><th>Status</th><th>Reason</th><th>Date</th></tr></thead>
      <tbody>
        {transactions.map(t => (
          <tr key={t._id}>
            <td>{t.merchant}</td>
            <td>{t.amount}</td>
            <td className={t.status === 'SUCCESS' ? 'success' : 'fail'}>{t.status}</td>
            <td>{t.reason || '-'}</td>
            <td>{new Date(t.createdAt).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
