# IMO/MMSI Validator

[![Tests](https://github.com/ishwindersialy/imo-mmsi-validator/actions/workflows/test.yml/badge.svg)](https://github.com/ishwindersialy/imo-mmsi-validator/actions/workflows/test.yml)

A small web tool that checks whether a ship's IMO number or MMSI is correctly formed, and shows the flag behind an MMSI. It runs entirely in the browser.

**Try it:** https://ishwindersialy.github.io/imo-mmsi-validator/

I built this as a self-learning project, to turn maritime rules into tested code.

## What it checks

| Number | Checks |
| --- | --- |
| IMO number | Has 7 digits, and the check digit is correct |
| Ship MMSI | Has 9 digits, starts with 2 to 7, and its first three digits are allocated by the ITU |

Examples to try:

| Type | Input | Result |
| --- | --- | --- |
| IMO | `9074729` | ✅ Check digit is correct |
| IMO | `9074728` | ❌ Check digit should be 9 |
| MMSI | `419000001` | ✅ MID 419, flag: India (Republic of) |
| MMSI | `299000001` | ❌ MID 299 is not allocated in the ITU table |

## How it works

### IMO number

Multiply the first six digits by 7, 6, 5, 4, 3 and 2, then add the results. The last digit of the total must match the seventh digit.

For IMO 9074729:

```text
(9×7) + (0×6) + (7×5) + (4×4) + (7×3) + (2×2) = 139
```

The total ends in 9 and the seventh digit is 9, so the number passes.

### MMSI

The first three digits of a ship's MMSI are the Maritime Identification Digits (MID). They show which administration the number belongs to. The tool looks the MID up in `flags.js`, which holds all 292 MIDs in the ITU table.

An MMSI has no check digit, so a mistyped number can still pass.

## Limits

- A pass means the number is well formed. It does not prove that the ship exists or that the number belongs to it.
- Only ship MMSIs are supported, not coast stations, search and rescue aircraft or navigation aids.
- MID allocations can change, so `flags.js` needs updating when the ITU table does.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | The web page |
| `validator.js` | The IMO and MMSI checks |
| `flags.js` | The MID list |
| `validator.test.js` | Automated tests |
| `package.json` | Project settings and the test command |
| `.github/workflows/test.yml` | Runs the tests on every push |

## Run the tests

The tests run on GitHub Actions after every push. To run them on a computer with Node.js 22 or later:

```bash
npm test
```

There is nothing to install, because the project has no dependencies.

## Ideas for later

- Accept an MMSI typed with spaces
- Recognise coast station MMSIs
- Check a whole list of numbers at once

## Data source

MID allocations come from the ITU Table of Maritime Identification Digits. Country and territory names are shown as the ITU writes them. This project is not affiliated with the ITU or the IMO.
