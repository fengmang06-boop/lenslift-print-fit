// Pixels per printed inch after a centered, borderless crop. No interpolation.
function printFit(width, height, inchesA, inchesB, requestedPPI = 300) {
  if (![width, height, inchesA, inchesB, requestedPPI].every(n=>Number.isFinite(n) && n > 0)) {
    throw new RangeError("Dimensions and PPI must be positive numbers")
  }
  const long = Math.max(width, height), short = Math.min(width, height)
  const a = Math.max(inchesA, inchesB), b = Math.min(inchesA, inchesB)
  const ppi = Math.min(long / a, short / b)
  const cropFraction = Math.max(0, 1 - (a * b * ppi * ppi) / (long * short))
  return {ppi, cropFraction, meetsTarget: ppi >= requestedPPI,
          printLong: a * ppi / requestedPPI, printShort: b * ppi / requestedPPI}
}
if (typeof module !== 'undefined') module.exports = printFit
