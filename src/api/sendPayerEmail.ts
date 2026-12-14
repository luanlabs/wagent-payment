import fetcher from '../utils/fetcher';

const sendPayerEmail = async (id: string, email: string): Promise<void> => {
  await fetcher(import.meta.env.VITE_WAGENT_API + `/orders/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
};

export default sendPayerEmail;
