const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const orders = {
  1001: { items: [
    { name: 'Rice', price: 100, qty: 1, hsn: '1006', gstRate: undefined },
    { name: 'Ghee', price: 200, qty: 1, hsn: '0405', gstRate: 12 }
  ] },
  1002: { coupon: 'SAVE10', items: [
    { name: 'Rice', price: 300, qty: 2, hsn: '1006', gstRate: 5 }
  ] },
  1004: { coupon: 'SAVE10', items: [
    { name: 'Ghee', price: 560, qty: 4, hsn: '0405', gstRate: 12 }
  ] },
  1008: { items: [
    { name: 'Tea', price: 150, qty: 2, hsn: '0902', gstRate: 18 },
    { name: 'Coffee', price: 200, qty: 1, hsn: '0901', gstRate: 18 }
  ] }
};

function summary({ subtotal, discount, tax, cgst, sgst, total }) {
  return { subtotal, discount, tax, cgst, sgst, total };
}

function invoiceLines({ rows }) {
  return rows.map(({ hsn, gstPercent, line, lineTax }) => [hsn, gstPercent, line, lineTax]);
}

test('#1001 resolves missing GST from the 5% HSN alongside a 12% item', () => {
  const order = orders[1001];
  const figures = invoice.computeInvoiceFigures(order);
  const checkout = pricing.computeTotals(order.items, order.coupon);
  assert.deepEqual(summary(figures), { subtotal: 300, discount: 0, tax: 29, cgst: 14.5, sgst: 14.5, total: 329 });
  assert.deepEqual(invoiceLines(figures), [['1006', 5, 100, 5], ['0405', 12, 200, 24]]);
  assert.deepEqual(summary(figures), summary(checkout));
});

test('#1002 applies SAVE10 before calculating GST', () => {
  const order = orders[1002];
  const figures = invoice.computeInvoiceFigures(order);
  const checkout = pricing.computeTotals(order.items, order.coupon);
  assert.deepEqual(summary(figures), { subtotal: 600, discount: 60, tax: 27, cgst: 13.5, sgst: 13.5, total: 567 });
  assert.deepEqual(invoiceLines(figures), [['1006', 5, 600, 27]]);
  assert.deepEqual(summary(figures), summary(checkout));
});

test('#1004 applies the ₹150 SAVE10 cap before calculating 12% GST', () => {
  const order = orders[1004];
  const figures = invoice.computeInvoiceFigures(order);
  const checkout = pricing.computeTotals(order.items, order.coupon);
  assert.deepEqual(summary(figures), { subtotal: 2240, discount: 150, tax: 250.8, cgst: 125.4, sgst: 125.4, total: 2340.8 });
  assert.deepEqual(invoiceLines(figures), [['0405', 12, 2240, 250.8]]);
  assert.deepEqual(summary(figures), summary(checkout));
});

test('#1008 matches checkout with all 18% items and no coupon', () => {
  const order = orders[1008];
  const figures = invoice.computeInvoiceFigures(order);
  const checkout = pricing.computeTotals(order.items, order.coupon);
  assert.deepEqual(summary(figures), { subtotal: 500, discount: 0, tax: 90, cgst: 45, sgst: 45, total: 590 });
  assert.deepEqual(invoiceLines(figures), [['0902', 18, 300, 54], ['0901', 18, 200, 36]]);
  assert.deepEqual(summary(figures), summary(checkout));
});

test('#1004 invoice matches checkout GST and total after the capped SAVE10 discount', () => {
  const order = { coupon: 'SAVE10', items: [
    { name: 'Groundnut oil', price: 1120, qty: 2, hsn: '1508', gstRate: undefined }
  ] };
  const checkout = pricing.computeTotals(order.items, order.coupon);
  const figures = invoice.computeInvoiceFigures(order);

  assert.deepEqual(summary(checkout), { subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5 });
  assert.deepEqual(summary(figures), summary(checkout));
  assert.deepEqual(invoiceLines(figures), [['1508', 5, 2240, 104.5]]);
});
