import { describe, expect, it } from "vitest";
import { analyseRequest } from "./analyseRequest";

describe("analyseRequest", () => {
  it("routes data-cleaning requests to data analysis", () => {
    expect(analyseRequest("Clean this CSV dataset").route).toBe("DATA ANALYSIS");
  });

  it("routes recruitment requests to workflow automation", () => {
    expect(analyseRequest("Shortlist candidates for an interview").route).toBe("WORKFLOW AUTOMATION");
  });

  it("routes campus reports to civic support", () => {
    expect(analyseRequest("The library Wi-Fi is broken").route).toBe("CIVIC SUPPORT");
  });

  it("uses a safe general route for unknown requests", () => {
    expect(analyseRequest("Hello there").route).toBe("GENERAL ASSISTANT");
  });

  it("prioritises data intent when a request contains multiple signals", () => {
    expect(analyseRequest("Analyse candidate data for hiring").route).toBe("DATA ANALYSIS");
  });
});
