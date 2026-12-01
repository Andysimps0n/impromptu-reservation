import supabase from '../lib/supabase.js';


export async function getSeats(session_id) {
  const { data , error } = await supabase
    .from('booking_seats')
    .select('seat, bookings(status)')
    .eq('session_id', session_id)
    .eq('active', true)

  if (error) throw error;

  return toSeatMap(data);
}

// [{ seat: 'E05', bookings: { status: 'paid' } }, ...]  ->  { E05: 'sold', F07: 'held' }
// paid = sold, any other live booking (pending) = held. No rows -> {}.
function toSeatMap(rows) {
  const seats = {};
  for (const row of rows) {
    seats[row.seat] = row.bookings.status === 'paid' ? 'sold' : 'held';
  }
  return seats;
}
