const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const getHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: 'Bearer ' + localStorage.getItem('token')
});
export const registerUser = (data) =>
  fetch(BASE_URL + '/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(r => r.json());
export const loginUser = (data) =>
  fetch(BASE_URL + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(r => r.json());
export const getCards = () =>
  fetch(BASE_URL + '/cards', { headers: getHeaders() }).then(r => r.json());
export const createCard = (data) =>
  fetch(BASE_URL + '/cards', { method: 'POST', headers: getHeaders(), body: JSON.stringify(data) }).then(r => r.json());
export const blockCard = (id) =>
  fetch(BASE_URL + '/cards/' + id + '/block', { method: 'PATCH', headers: getHeaders() }).then(r => r.json());
export const unblockCard = (id) =>
  fetch(BASE_URL + '/cards/' + id + '/unblock', { method: 'PATCH', headers: getHeaders() }).then(r => r.json());
export const getTransactions = () =>
  fetch(BASE_URL + '/transactions', { headers: getHeaders() }).then(r => r.json());
export const createTransaction = (data) =>
  fetch(BASE_URL + '/transactions', { method: 'POST', headers: getHeaders(), body: JSON.stringify(data) }).then(r => r.json());
