// Navigation
function showForm(formId) {
  // Hide all cards
  document.querySelectorAll('.card').forEach(card => {
    card.classList.remove('active');
  });
  
  // Remove active from nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Show selected
  document.getElementById('form-' + formId).classList.add('active');
  event.target.closest('.nav-item').classList.add('active');
}

// Special field check for Exam form
function checkSpecialField() {
  const roll = document.getElementById('DipendraThapa_10_rollNo').value;
  const name = document.getElementById('DipendraThapa_10_fullname').value.trim().toLowerCase();
  const container = document.getElementById('specialFieldContainer');
  const input = document.getElementById('DipendraThapa_10_specialId');
  
  if (roll === '10' || name === 'dipendra thapa') {
    container.classList.remove('hidden');
    input.required = true;
    if (!input.value) input.value = 'DipendraThapa_10';
  } else {
    container.classList.add('hidden');
    input.required = false;
    input.value = '';
  }
}

document.getElementById('DipendraThapa_10_fullname').addEventListener('input', checkSpecialField);

// 1. Entrance Exam Validation
function validateExam() {
  const name = document.getElementById('DipendraThapa_10_fullname').value.trim();
  const age = parseInt(document.getElementById('DipendraThapa_10_age').value);
  const phone = document.getElementById('DipendraThapa_10_phone').value.trim();
  const stream = document.getElementById('DipendraThapa_10_stream').value;
  const agree = document.getElementById('DipendraThapa_10_agree').checked;
  const special = document.getElementById('DipendraThapa_10_specialId');

  const namePattern = /^[A-Za-z\s]+$/;
  const phoneDigits = phone.replace(/\D/g, '');
  const phoneStart = phoneDigits.substring(0,2);

  if (!name || !namePattern.test(name)) { alert('Please enter a valid name (letters only).'); return false; }
  if (isNaN(age) || age < 16 || age > 30) { alert('Age must be between 16 and 30.'); return false; }
  if (phoneDigits.length !== 10 || (phoneStart !== '98' && phoneStart !== '97')) {
    alert('Phone must be 10 digits starting with 98 or 97.'); return false;
  }
  if (!stream) { alert('Please select an exam stream.'); return false; }
  if (!agree) { alert('Please confirm that all details are correct.'); return false; }
  if (!special.classList.contains('hidden') && !special.value.trim()) {
    alert('Please fill the Special ID field.'); return false;
  }

  alert('✅ Entrance Exam Application Submitted Successfully!');
  return false;
}

// 2. Mark Sheet Generator
function generateMarksheet() {
  const name = document.getElementById('DipendraThapa_10_studentName').value.trim();
  const roll = document.getElementById('DipendraThapa_10_rollNumber').value;
  const eng = parseFloat(document.getElementById('DipendraThapa_10_english').value);
  const math = parseFloat(document.getElementById('DipendraThapa_10_math').value);
  const sci = parseFloat(document.getElementById('DipendraThapa_10_science').value);

  if (!name) { alert('Please enter student name.'); return false; }
  if (!roll) { alert('Please enter roll number.'); return false; }
  if (isNaN(eng) || eng < 0 || eng > 100) { alert('English marks must be 0-100.'); return false; }
  if (isNaN(math) || math < 0 || math > 100) { alert('Math marks must be 0-100.'); return false; }
  if (isNaN(sci) || sci < 0 || sci > 100) { alert('Science marks must be 0-100.'); return false; }

  const total = eng + math + sci;
  const percent = (total / 3).toFixed(2);
  const pass = eng >= 40 && math >= 40 && sci >= 40;

  let grade, gradeClass;
  if (!pass) { grade = 'Fail'; gradeClass = 'grade-fail'; }
  else if (percent >= 80) { grade = 'A'; gradeClass = 'grade-a'; }
  else if (percent >= 60) { grade = 'B'; gradeClass = 'grade-b'; }
  else { grade = 'C'; gradeClass = 'grade-c'; }

  document.getElementById('totalMarks').textContent = total + '/300';
  document.getElementById('percentage').textContent = percent + '%';
  document.getElementById('passFail').textContent = pass ? '✅ Pass' : '❌ Fail';
  const gradeEl = document.getElementById('grade');
  gradeEl.textContent = grade;
  gradeEl.className = 'result-value ' + gradeClass;

  document.getElementById('marksheetResult').classList.add('show');
  return false;
}

// 3. SIM Registration
function validateSIM() {
  const name = document.getElementById('DipendraThapa_10_simFullname').value.trim();
  const citizen = document.getElementById('DipendraThapa_10_citizenship').value.trim();
  const dob = document.getElementById('DipendraThapa_10_simDob').value;
  const nationality = document.getElementById('DipendraThapa_10_nationality').value;
  const simType = document.querySelector('input[name="DipendraThapa_10_simType"]:checked');
  const terms = document.getElementById('DipendraThapa_10_simTerms').checked;

  const namePattern = /^[A-Za-z\s]+$/;

  if (!name || !namePattern.test(name)) { alert('Please enter a valid name (letters only).'); return false; }
  if (citizen.length < 10) { alert('Citizenship number must be at least 10 characters.'); return false; }
  
  if (dob) {
    const birth = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    if (today < new Date(birth.setFullYear(birth.getFullYear() + age))) age--;
    if (age < 18) { alert('You must be 18 or above.'); return false; }
  } else { alert('Please enter date of birth.'); return false; }

  if (!nationality) { alert('Please select nationality.'); return false; }
  if (!simType) { alert('Please select SIM type.'); return false; }
  if (!terms) { alert('Please accept Terms & Conditions.'); return false; }

  document.getElementById('simSuccess').classList.add('show');
  setTimeout(() => {
    document.getElementById('simSuccess').classList.remove('show');
    event.target.reset();
  }, 4000);
  return false;
}

// 4. Course Enrollment
function toggleExp(show) {
  const field = document.getElementById('expDetailsField');
  const textarea = document.getElementById('DipendraThapa_10_expDetails');
  if (show) {
    field.classList.remove('hidden');
    textarea.required = true;
  } else {
    field.classList.add('hidden');
    textarea.required = false;
    textarea.value = '';
  }
}

function validateCourse() {
  const name = document.getElementById('DipendraThapa_10_courseName').value.trim();
  const email = document.getElementById('DipendraThapa_10_courseEmail').value.trim();
  const course = document.getElementById('DipendraThapa_10_courseSelect').value;
  const mode = document.querySelector('input[name="DipendraThapa_10_studyMode"]:checked');
  const exp = document.querySelector('input[name="DipendraThapa_10_hasExperience"]:checked');
  const expDetails = document.getElementById('DipendraThapa_10_expDetails').value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name) { alert('Please enter your name.'); return false; }
  if (!email || !emailPattern.test(email)) { alert('Please enter a valid email.'); return false; }
  if (!course) { alert('Please select a course.'); return false; }
  if (!mode) { alert('Please select mode of study.'); return false; }
  if (!exp) { alert('Please indicate previous experience.'); return false; }
  if (exp.value === 'Yes' && !expDetails) { alert('Please provide experience details.'); return false; }

  alert('🎓 Enrollment Successful! Check your email for confirmation.');
  event.target.reset();
  toggleExp(false);
  return false;
}

// 5. Hospital Appointment
function validateHospital() {
  const name = document.getElementById('DipendraThapa_10_patientName').value.trim();
  const age = parseInt(document.getElementById('DipendraThapa_10_patientAge').value);
  const phone = document.getElementById('DipendraThapa_10_patientPhone').value.trim();
  const dept = document.getElementById('DipendraThapa_10_department').value;
  const date = document.getElementById('DipendraThapa_10_appointmentDate').value;
  const time = document.getElementById('DipendraThapa_10_timeSlot').value;

  const namePattern = /^[A-Za-z\s]+$/;
  const phoneDigits = phone.replace(/\D/g, '');
  const phoneStart = phoneDigits.substring(0,2);

  if (!name || !namePattern.test(name)) { alert('Please enter a valid name (letters only).'); return false; }
  if (isNaN(age) || age <= 0) { alert('Age must be greater than 0.'); return false; }
  if (phoneDigits.length !== 10 || (phoneStart !== '98' && phoneStart !== '97')) {
    alert('Phone must be 10 digits starting with 98 or 97.'); return false;
  }

  if (date) {
    const selected = new Date(date);
    const today = new Date();
    today.setHours(0,0,0,0);
    if (selected < today) { alert('Appointment date cannot be in the past.'); return false; }
  } else { alert('Please select appointment date.'); return false; }

  if (!dept) { alert('Please select department.'); return false; }
  if (!time) { alert('Please select time slot.'); return false; }

  alert(`✅ Appointment Confirmed!\n\nPatient: ${name}\nDepartment: ${dept}\nDate: ${date}\nTime: ${time}\n\nPlease arrive 15 minutes early.`);
  event.target.reset();
  return false;
}

// Set min date for appointment
document.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('DipendraThapa_10_appointmentDate').setAttribute('min', today);
});
