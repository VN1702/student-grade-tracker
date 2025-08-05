// JS to be implemented by participants
// Starter logic: grabbing form and table
const form = document.getElementById('grade-form');
const subjectInput = document.getElementById('subject');
const marksInput = document.getElementById('marks');
const tableBody = document.getElementById('grade-table-body');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  // Participant should add logic to insert row, calculate grade
  const subject = subjectInput.value.trim();
  const marks = parseFloat(marksInput.value.trim());

  // Reset fields
  subjectInput.value = '';
  marksInput.value = '';
});