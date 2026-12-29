import { Router } from 'express';
import { getSeats } from '../services/seatsService.js'
const router = Router();

router.get("/", async (req, res) => {
  const sessionId = Number(req.query.sessionId);

  if(!Number.isInteger(sessionId) || sessionId <= 0) {
    return res.status(400).json({error : "sessionId must be a positive integer"})
  }
    const seats = await getSeats(sessionId);
    res.json(seats)
});
export default router;
