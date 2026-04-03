function calculateGrade() {
  const s1 = Number(document.getElementById('score1').value);
  const s2 = Number(document.getElementById('score2').value);
  const s3 = Number(document.getElementById('score3').value);

  if (isNaN(s1) || isNaN(s2) || isNaN(s3)) {
    document.getElementById('result').textContent = 'Please enter all scores.';
    return;
  }

  const avg = (s1 + s2 + s3) / 3;
  let letter = '';

  if (avg >= 90) letter = 'A';
  else if (avg >= 80) letter = 'B';
  else if (avg >= 70) letter = 'C';
  else if (avg >= 60) letter = 'D';
  else letter = 'F';

  document.getElementById('result').textContent = `Average: ${avg.toFixed(2)} | Grade: ${letter}`;
}
