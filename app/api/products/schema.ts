import { z } from 'zod';

const schema = z.object({
  name: z.string().trim().min(3),
  price: z.number().min(0),
});

export default schema;
