import test from "node:test";
import assert from "node:assert/strict";
import { checkImo, checkMmsi } from "./validator.js";

test("accepts a correct IMO number", () => {
  assert.equal(checkImo("9074729").valid, true);
});

test("accepts the IMO prefix", () => {
  assert.equal(checkImo("IMO 9074729").valid, true);
});

test("rejects a wrong check digit", () => {
  assert.equal(checkImo("9074728").valid, false);
});

test("rejects an IMO number that is too short", () => {
  assert.equal(checkImo("907472").valid, false);
});

test("finds the flag from an MMSI", () => {
  assert.match(checkMmsi("419000001").reason, /India/);
});

test("rejects an MMSI that does not belong to a ship", () => {
  assert.equal(checkMmsi("002320001").valid, false);
});
