import { z } from 'zod';

export const HorseSchema = z.object({
  id: z.number(),
  name: z.string(),
  color: z.string(),
  condition: z.number().min(1).max(100),
});

export type Horse = z.infer<typeof HorseSchema>;

export const RoundSchema = z.object({
  round: z.number().min(1).max(6),
  distance: z.number(),
  horses: z.array(HorseSchema),
});

export type Round = z.infer<typeof RoundSchema>;

export const FinishOrderSchema = z.object({
  position: z.number(),
  horseId: z.number(),
  horseName: z.string(),
  horseColor: z.string(),
});

export type FinishOrder = z.infer<typeof FinishOrderSchema>;

export type RaceStatus = 'idle' | 'running' | 'paused' | 'finished';

export const GenerateProgramRequestSchema = z.object({
  horseIds: z.array(z.number()),
  seed: z.number().optional(),
});

export type GenerateProgramRequest = z.infer<typeof GenerateProgramRequestSchema>;
