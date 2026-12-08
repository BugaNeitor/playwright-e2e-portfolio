import { test, expect, type APIRequestContext } from '@playwright/test';
import { AuthSchema, BookingSchema, CreatedBookingSchema, type Booking } from './schemas';

/** Usuario de demostración público de restful-booker. */
const ADMIN = { username: process.env.BOOKER_USER ?? 'admin', password: process.env.BOOKER_PASSWORD ?? 'password123' };
const HEADERS = { Accept: 'application/json', 'Content-Type': 'application/json' };

const newBooking = (overrides: Partial<Booking> = {}): Booking => ({
  firstname: 'Ana',
  lastname: `QA-${Date.now()}`,
  totalprice: 250,
  depositpaid: true,
  bookingdates: { checkin: '2027-03-01', checkout: '2027-03-05' },
  additionalneeds: 'Desayuno',
  ...overrides,
});

async function getToken(request: APIRequestContext) {
  const res = await request.post('/auth', { data: ADMIN, headers: HEADERS });
  expect(res.ok()).toBeTruthy();
  return AuthSchema.parse(await res.json()).token;
}

async function createBooking(request: APIRequestContext, data = newBooking()) {
  const res = await request.post('/booking', { data, headers: HEADERS });
  expect(res.status()).toBe(200);
  return CreatedBookingSchema.parse(await res.json());
}

test.describe('API de reservas', () => {
  test('el servicio responde (health check) @smoke', async ({ request }) => {
    const res = await request.get('/ping');
    expect(res.status()).toBe(201);
  });

  test('crea una reserva y la devuelve igual al consultarla', async ({ request }) => {
    const data = newBooking();
    const { bookingid, booking } = await createBooking(request, data);
    expect(booking).toEqual(data);

    const res = await request.get(`/booking/${bookingid}`, { headers: HEADERS });
    expect(res.status()).toBe(200);
    expect(BookingSchema.parse(await res.json())).toEqual(data);
  });

  test('ciclo completo: crear, actualizar, modificar parcialmente y borrar', async ({ request }) => {
    const token = await getToken(request);
    const auth = { ...HEADERS, Cookie: `token=${token}` };
    const { bookingid } = await createBooking(request);

    const updated = newBooking({ firstname: 'Beto', totalprice: 400, depositpaid: false });
    const put = await request.put(`/booking/${bookingid}`, { data: updated, headers: auth });
    expect(put.status()).toBe(200);
    expect(BookingSchema.parse(await put.json())).toEqual(updated);

    const patch = await request.patch(`/booking/${bookingid}`, { data: { totalprice: 999 }, headers: auth });
    expect(patch.status()).toBe(200);
    expect((await patch.json()).totalprice).toBe(999);

    const del = await request.delete(`/booking/${bookingid}`, { headers: auth });
    expect(del.status()).toBe(201);

    const gone = await request.get(`/booking/${bookingid}`, { headers: HEADERS });
    expect(gone.status()).toBe(404);
  });

  test('busca reservas por nombre y apellido', async ({ request }) => {
    const data = newBooking();
    const { bookingid } = await createBooking(request, data);
    const res = await request.get('/booking', { params: { firstname: data.firstname, lastname: data.lastname } });
    expect(res.status()).toBe(200);
    const ids = (await res.json()).map((b: { bookingid: number }) => b.bookingid);
    expect(ids).toContain(bookingid);
  });

  test.describe('casos negativos', () => {
    test('no permite modificar sin token', async ({ request }) => {
      const { bookingid } = await createBooking(request);
      const res = await request.put(`/booking/${bookingid}`, { data: newBooking(), headers: HEADERS });
      expect(res.status()).toBe(403);
    });

    test('no permite borrar con un token inválido', async ({ request }) => {
      const { bookingid } = await createBooking(request);
      const res = await request.delete(`/booking/${bookingid}`, { headers: { ...HEADERS, Cookie: 'token=invalido' } });
      expect(res.status()).toBe(403);
    });

    test('rechaza credenciales incorrectas', async ({ request }) => {
      const res = await request.post('/auth', { data: { username: 'admin', password: 'mal' }, headers: HEADERS });
      expect(await res.json()).toEqual({ reason: 'Bad credentials' });
    });

    test('devuelve 404 para una reserva inexistente', async ({ request }) => {
      const res = await request.get('/booking/999999999', { headers: HEADERS });
      expect(res.status()).toBe(404);
    });
  });
});
