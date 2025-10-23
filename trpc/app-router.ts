import { createTRPCRouter } from "./create-context";
import hiRoute from "./routes/example/hi/route";
import csvRoute from "./routes/csv/route";

export const appRouter = createTRPCRouter({
  example: createTRPCRouter({
    hi: hiRoute,
  }),
  csv: csvRoute,
});

export type AppRouter = typeof appRouter;
