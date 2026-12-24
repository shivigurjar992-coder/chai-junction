const prices = {"masala-chai":{"name":"Masala Chai","price":120},"ginger-chai":{"name":"Ginger Chai","price":110},"cardamom-chai":{"name":"Cardamom Chai","price":120},"tulsi-chai":{"name":"Tulsi Chai","price":110},"kashmiri-kahwa":{"name":"Kashmiri Kahwa","price":150},"lemon-chai":{"name":"Lemon Chai","price":100},"chocolate-chai":{"name":"Chocolate Chai","price":140}};
const form = document.getElementById('order-form');
const total = document.getElementById('total');
const panel = document.getElementById('summary-panel');
const summary = document.getElementById('summary');
const status = document.getElementById('order-status');
const selected = new URLSearchParams(location.search).get('tea');
if (Object.hasOwn(prices, selected)) form.elements[selected].value = 1;
function calculate() {
  let amount = 0;
  const lines = [];
  for (const [id, item] of Object.entries(prices)) {
    const quantity = Number(form.elements[id].value);
    if (!Number.isInteger(quantity) || quantity < 0 || quantity > 20) continue;
    if (quantity) {
      amount += quantity * item.price;
      lines.push(quantity + ' × ' + item.name + ' — ₹' + quantity * item.price);
    }
  }
  total.textContent = 'Total: ₹' + amount;
  return {amount, lines};
}
calculate();
form.addEventListener('input', () => {
  calculate();
  panel.hidden = true;
  status.textContent = '';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const {amount, lines} = calculate();
  if (!lines.length) {
    panel.hidden = true;
    status.textContent = 'Choose at least one cup to prepare an order.';
    return;
  }
  summary.value = 'Chai Junction order\n' + lines.join('\n') + '\nTotal: ₹' + amount;
  panel.hidden = false;
  status.textContent = 'Your order summary is ready to copy.';
});
document.getElementById('copy-order').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(summary.value);
    status.textContent = 'Order copied.';
  } catch {
    summary.focus();
    summary.select();
    status.textContent = 'Summary selected. Use your device’s copy command.';
  }
});
