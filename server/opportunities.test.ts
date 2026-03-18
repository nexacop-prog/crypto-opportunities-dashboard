import { describe, it, expect, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Create a mock context for testing
function createMockContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("opportunities router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    const ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  describe("opportunities.list", () => {
    it("should return all opportunities when no filters are applied", async () => {
      const result = await caller.opportunities.list({});
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    it("should filter opportunities by type", async () => {
      const result = await caller.opportunities.list({ type: "airdrop" });
      expect(Array.isArray(result)).toBe(true);
      result.forEach((opp) => {
        expect(opp.type).toBe("airdrop");
      });
    });

    it("should filter opportunities by risk level", async () => {
      const result = await caller.opportunities.list({ riskLevel: "low" });
      expect(Array.isArray(result)).toBe(true);
      result.forEach((opp) => {
        expect(opp.riskLevel).toBe("low");
      });
    });

    it("should search opportunities by name", async () => {
      const result = await caller.opportunities.list({ search: "Monad" });
      expect(Array.isArray(result)).toBe(true);
      if (result.length > 0) {
        expect(result[0].name.toLowerCase()).toContain("monad");
      }
    });

    it("should combine multiple filters", async () => {
      const result = await caller.opportunities.list({
        type: "testnet",
        riskLevel: "low",
      });
      expect(Array.isArray(result)).toBe(true);
      result.forEach((opp) => {
        expect(opp.type).toBe("testnet");
        expect(opp.riskLevel).toBe("low");
      });
    });
  });

  describe("opportunities.getById", () => {
    it("should return an opportunity by id", async () => {
      // First, get all opportunities to find a valid ID
      const allOpportunities = await caller.opportunities.list({});
      if (allOpportunities.length > 0) {
        const firstOpp = allOpportunities[0];
        const result = await caller.opportunities.getById({ id: firstOpp.id });
        expect(result).not.toBeNull();
        expect(result?.id).toBe(firstOpp.id);
        expect(result?.name).toBe(firstOpp.name);
      }
    });

    it("should return null for non-existent opportunity", async () => {
      const result = await caller.opportunities.getById({ id: 99999 });
      expect(result).toBeNull();
    });
  });

  describe("data integrity", () => {
    it("should have required fields in all opportunities", async () => {
      const result = await caller.opportunities.list({});
      expect(result.length).toBeGreaterThan(0);

      result.forEach((opp) => {
        expect(opp.id).toBeDefined();
        expect(opp.name).toBeDefined();
        expect(opp.type).toBeDefined();
        expect(["airdrop", "testnet", "bounty"]).toContain(opp.type);
        expect(opp.status).toBeDefined();
        expect(["active", "potential", "past"]).toContain(opp.status);
        expect(opp.riskLevel).toBeDefined();
        expect(["low", "medium", "high"]).toContain(opp.riskLevel);
      });
    });

    it("should have valid reward information", async () => {
      const result = await caller.opportunities.list({});
      expect(result.length).toBeGreaterThan(0);

      result.forEach((opp) => {
        // rewardAmount and rewardType can be null, but if one is present, validate format
        if (opp.rewardAmount) {
          expect(typeof opp.rewardAmount).toBe("string");
        }
        if (opp.rewardType) {
          expect(typeof opp.rewardType).toBe("string");
        }
      });
    });

    it("should have valid source information", async () => {
      const result = await caller.opportunities.list({});
      expect(result.length).toBeGreaterThan(0);

      result.forEach((opp) => {
        if (opp.sourceUrl) {
          expect(opp.sourceUrl).toMatch(/^https?:\/\//);
        }
      });
    });
  });
});
