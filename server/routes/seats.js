import { Router } from 'express';
import { getSeats } from '../services/seatsService.js'
const router = Router();

router.get("/", async (req, res) => {
  const show = Number(req.query.show);

  if(!Number.isInteger(show) || show <= 0) {
    return res.status(400).json({error : "show must be a positive integer"})
  }
    const seats = await getSeats(show);
    res.json(seats)
});
export default router;
