import { z } from 'zod'
import { parseDuration } from '../../../../shared/utils/duration.js'

// ───── Shared fields ───────────────────────────

// Distance in km from a text input, accepts a decimal comma ("21,0975") or dot
const distanceKm = z
  .string()
  .trim()
  .transform((value) => Number(value.replace(',', '.')))
  .pipe(z.number().positive())

// ───── Input ───────────────────────────────────

// Pace
export const paceCalculatorPaceInput = z.object({
  time: z
    .string()
    .regex(/^\d+(:\d{1,2}){0,2}$/)
    .transform(parseDuration)
    .pipe(z.number().positive()),
  distance: distanceKm,
})

// Time
export const paceCalculatorTimeInput = z.object({
  pace: z
    .string()
    .regex(/^\d+(:\d{1,2}){0,1}$/)
    .transform(parseDuration)
    .pipe(z.number().positive()),
  distance: distanceKm,
})

// Distance
export const paceCalculatorDistanceInput = z.object({
  time: z
    .string()
    .regex(/^\d+(:\d{1,2}){0,2}$/)
    .transform(parseDuration)
    .pipe(z.number().positive()),
  pace: z
    .string()
    .regex(/^\d+(:\d{1,2}){0,1}$/)
    .transform(parseDuration)
    .pipe(z.number().positive()),
})

// ───── Types ───────────────────────────────────

export type PaceCalculatorPaceInput = z.infer<typeof paceCalculatorPaceInput>
export type PaceCalculatorTimeInput = z.infer<typeof paceCalculatorTimeInput>
export type PaceCalculatorDistanceInput = z.infer<typeof paceCalculatorDistanceInput>
