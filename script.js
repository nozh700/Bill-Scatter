function calculate() {
  const bill = parseFloat(document.getElementById('totalBill').value);
  const people = parseInt(document.getElementById('numPeople').value);
  const tip = parseFloat(document.getElementById('tipPercent').value) || 0;

  if (!bill || bill <= 0) {
    alert('Please enter a valid bill amount.');
    return;
  }
  if (!people || people < 1) {
    alert('Please enter at least 1 person.');
    return;
  }

  const tipAmount = (bill * tip) / 100;
  const total = bill + tipAmount;
  const perPerson = total / people;
  const tipPerPerson = tipAmount / people;

  document.getElementById('totalWithTip').textContent = '₹' + total.toFixed(2);
  document.getElementById('perPerson').textContent = '₹' + perPerson.toFixed(2);
  document.getElementById('tipPerPerson').textContent = '₹' + tipPerPerson.toFixed(2);

  document.getElementById('result').style.display = 'block';
}