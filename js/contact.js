/* =====================================================
   contact.js — Contact Form Validation & Submission
   ===================================================== */

const contactForm = document.getElementById('contactForm');
const successMsg  = document.getElementById('successMsg');

/**
 * Show or hide a field error message.
 * @param {string}  fieldId  — id of the error <div>
 * @param {boolean} isError  — true = show, false = hide
 */
function setError(fieldId, isError) {
  const errEl = document.getElementById('err-' + fieldId);
  if (errEl) errEl.classList.toggle('show', isError);
}

/**
 * Validate a single field and return true if valid.
 */
function validateField(id) {
  const el  = document.getElementById(id);
  const val = el ? el.value.trim() : '';

  switch (id) {
    case 'fname':
      if (val.length < 2) { setError(id, true);  return false; }
      setError(id, false); return true;

    case 'femail': {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(val)) { setError(id, true);  return false; }
      setError(id, false); return true;
    }

    case 'ftopic':
      if (!val) { setError(id, true);  return false; }
      setError(id, false); return true;

    case 'fmessage':
      if (val.length < 10) { setError(id, true);  return false; }
      setError(id, false); return true;

    default:
      return true; // optional fields always pass
  }
}

/* Live validation — clear errors as user types */
['fname', 'femail', 'ftopic', 'fmessage'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('input',  () => validateField(id));
    el.addEventListener('change', () => validateField(id));
  }
});

/* ---- Form submit ---- */
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const fields  = ['fname', 'femail', 'ftopic', 'fmessage'];
  const results = fields.map(validateField);
  const allValid = results.every(Boolean);

  if (allValid) {
    // Hide form, show success message
    contactForm.style.display = 'none';
    successMsg.classList.add('show');

    // Optional: scroll to success message
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});
