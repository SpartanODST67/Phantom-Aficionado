import { Pool } from "pg";

export const dbPool = new Pool({
  ssl: {
    rejectUnauthorized: false,
  },
});
