import test from "node:test";
import assert from "node:assert/strict";
import { analyseRequest } from "./analyseRequest.js";

test("routes data-cleaning requests to data analysis", () => {
  assert.equal(analyseRequest("Clean this CSV dataset").route, "DATA ANALYSIS");
});

test("routes recruitment requests to workflow automation", () => {
  assert.equal(analyseRequest("Shortlist candidates for an interview").route, "WORKFLOW AUTOMATION");
});

test("routes campus reports to civic support", () => {
  assert.equal(analyseRequest("The library Wi-Fi is broken").route, "CIVIC SUPPORT");
});

test("uses a safe general route for unknown requests", () => {
  assert.equal(analyseRequest("Hello there").route, "GENERAL ASSISTANT");
});

test("prioritises data intent when a request contains multiple signals", () => {
  assert.equal(analyseRequest("Analyse candidate data for hiring").route, "DATA ANALYSIS");
});
