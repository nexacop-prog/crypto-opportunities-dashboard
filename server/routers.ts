import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  opportunities: router({
    list: publicProcedure
      .input(z.object({
        type: z.enum(["airdrop", "testnet", "bounty"]).optional(),
        riskLevel: z.enum(["low", "medium", "high"]).optional(),
        search: z.string().optional(),
      }))
      .query(async ({ input }) => {
        const { getAllOpportunities, getOpportunitiesByType, getOpportunitiesByRiskLevel, searchOpportunities } = await import("./db");
        
        let opportunities = await getAllOpportunities();
        
        if (input.search) {
          opportunities = await searchOpportunities(input.search);
        }
        
        if (input.type) {
          opportunities = opportunities.filter(opp => opp.type === input.type);
        }
        
        if (input.riskLevel) {
          opportunities = opportunities.filter(opp => opp.riskLevel === input.riskLevel);
        }
        
        return opportunities;
      }),
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const { getDb } = await import("./db");
        const { opportunities } = await import("../drizzle/schema");
        const { eq } = await import("drizzle-orm");
        const db = await getDb();
        if (!db) return null;
        const result = await db.select().from(opportunities).where(eq(opportunities.id, input.id)).limit(1);
        return result.length > 0 ? result[0] : null;
      }),
  }),
});

export type AppRouter = typeof appRouter;
