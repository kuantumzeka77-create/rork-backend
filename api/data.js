import { getData } from '../utils/getData';

export default async function handler(req, res) {
  try {
    const data = await getData();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
