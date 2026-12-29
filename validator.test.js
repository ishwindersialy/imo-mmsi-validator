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

test("finds every Singapore MID", () => {
  for (const mid of ["563", "564", "565", "566"]) {
    assert.match(checkMmsi(mid + "000001").reason, /Singapore/);
  }
});

test("shows all three territories that share MID 306", () => {
  const { reason } = checkMmsi("306000001");
  assert.match(reason, /Bonaire/);
  assert.match(reason, /Curaçao/);
  assert.match(reason, /Sint Maarten/);
});

test("rejects an MMSI whose MID is not allocated", () => {
  assert.equal(checkMmsi("299000001").valid, false);
});
