import request from 'supertest'
import { describe, it } from 'vitest'
import { app } from '../../../../app.js'

const path = '/cs/health/bezecka-kalkulacka'

describe(path, () => {
  // GET: the empty page with all three forms loads
  it('Returns 200 on GET request', async () => {
    await request(app).get(path).expect(200)
  })

  // ───── Pace form: time + distance -> pace ─────

  // Valid time in h:mm:ss
  it('Returns 200 on POST for valid pace input (h:mm:ss)', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'pace', time: '01:42:10', distance: '21.1' })
      .expect(200)
  })

  // Valid time in mm:ss
  it('Returns 200 on POST for valid pace input (mm:ss)', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'pace', time: '42:10', distance: '10' })
      .expect(200)
  })

  // Valid time as plain seconds
  it('Returns 200 on POST for valid pace input (seconds only)', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'pace', time: '2530', distance: '10' })
      .expect(200)
  })

  // Decimal comma in the distance, as Czech users type it
  it('Returns 200 on POST for distance with a decimal comma', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'pace', time: '01:20:25', distance: '21,0975' })
      .expect(200)
  })

  // Zero time parses to 0 seconds and fails .positive()
  it('Returns 400 on POST for zero time', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'pace', time: '00:00', distance: '10' })
      .expect(400)
  })

  // Letters in the time fail the regex
  it('Returns 400 on POST for time containing letters', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'pace', time: '42:1a', distance: '10' })
      .expect(400)
  })

  // Zero distance fails .positive()
  it('Returns 400 on POST for zero distance', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'pace', time: '42:10', distance: '0' })
      .expect(400)
  })

  // Negative distance fails .positive()
  it('Returns 400 on POST for negative distance', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'pace', time: '42:10', distance: '-5' })
      .expect(400)
  })

  // Text in the distance coerces to NaN and fails
  it('Returns 400 on POST for non-numeric distance', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'pace', time: '42:10', distance: 'abc' })
      .expect(400)
  })

  // Missing time field fails z.string()
  it('Returns 400 on POST for missing time', async () => {
    await request(app).post(path).type('form').send({ form_id: 'pace', distance: '10' }).expect(400)
  })

  // ───── Time form: pace + distance -> time ─────

  // Valid pace in mm:ss
  it('Returns 200 on POST for valid time input', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'time', pace: '04:30', distance: '10' })
      .expect(200)
  })

  // Pace with an hours segment fails the two-segment pace regex
  it('Returns 400 on POST for pace with three segments', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'time', pace: '01:05:00', distance: '10' })
      .expect(400)
  })

  // Empty distance coerces to 0 and fails .positive()
  it('Returns 400 on POST for empty distance', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'time', pace: '04:30', distance: '' })
      .expect(400)
  })

  // ───── Distance form: time + pace -> distance ─────

  // Valid time and pace
  it('Returns 200 on POST for valid distance input', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'distance', time: '45:00', pace: '05:00' })
      .expect(200)
  })

  // Zero pace would divide by zero, fails .positive()
  it('Returns 400 on POST for zero pace', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'distance', time: '45:00', pace: '0' })
      .expect(400)
  })

  // Missing pace field fails z.string()
  it('Returns 400 on POST for missing pace', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'distance', time: '45:00' })
      .expect(400)
  })

  // ───── Unknown form ─────

  // An unknown form_id falls into the controller's else branch
  it('Returns 400 on POST for unknown form_id', async () => {
    await request(app)
      .post(path)
      .type('form')
      .send({ form_id: 'foo', time: '45:00', pace: '05:00' })
      .expect(400)
  })
})
