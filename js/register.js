/* js/register.js */

document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  if (!registerForm) return;

  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const strengthBar = document.querySelector('.password-strength-bar');
  const strengthText = document.querySelector('.password-strength-text');
  
  // Show / Hide password toggles
  initPasswordVisibilityToggles();

  // Password Strength Monitor
  if (passwordInput && strengthBar && strengthText) {
    passwordInput.addEventListener('input', () => {
      const val = passwordInput.value;
      const strength = calculatePasswordStrength(val);
      
      // Reset classes
      strengthBar.className = 'password-strength-bar';
      
      if (val.length === 0) {
        strengthBar.style.width = '0%';
        strengthText.textContent = 'Password strength';
      } else if (strength === 1) {
        strengthBar.classList.add('strength-weak');
        strengthText.textContent = 'Strength: Weak';
        strengthText.style.color = '#EF4444';
      } else if (strength === 2) {
        strengthBar.classList.add('strength-medium');
        strengthText.textContent = 'Strength: Medium';
        strengthText.style.color = '#F59E0B';
      } else if (strength === 3) {
        strengthBar.classList.add('strength-strong');
        strengthText.textContent = 'Strength: Strong';
        strengthText.style.color = '#10B981';
      }
    });
  }

  // Registration Validation handler
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const roleInput = document.getElementById('role');
    const successAlert = document.getElementById('successAlert');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');

    let isValid = true;

    // Reset error messages
    nameError.style.display = 'none';
    emailError.style.display = 'none';
    passwordError.style.display = 'none';
    confirmPasswordError.style.display = 'none';
    if (successAlert) successAlert.style.display = 'none';

    // Full name check
    if (!fullNameInput.value.trim()) {
      nameError.textContent = 'Full Name is required';
      nameError.style.display = 'flex';
      isValid = false;
    }

    // Email check
    const emailVal = emailInput.value.trim();
    if (!emailVal) {
      emailError.textContent = 'Email address is required';
      emailError.style.display = 'flex';
      isValid = false;
    } else if (!validateEmail(emailVal)) {
      emailError.textContent = 'Please enter a valid email address';
      emailError.style.display = 'flex';
      isValid = false;
    }

    // Password strength check
    const passwordVal = passwordInput.value;
    if (!passwordVal) {
      passwordError.textContent = 'Password is required';
      passwordError.style.display = 'flex';
      isValid = false;
    } else if (passwordVal.length < 6) {
      passwordError.textContent = 'Password must be at least 6 characters';
      passwordError.style.display = 'flex';
      isValid = false;
    }

    // Confirm password check
    if (confirmPasswordInput.value !== passwordVal) {
      confirmPasswordError.textContent = 'Passwords do not match';
      confirmPasswordError.style.display = 'flex';
      isValid = false;
    }

    if (isValid) {
      if (successAlert) {
        successAlert.textContent = 'Account created successfully! Redirecting to login...';
        successAlert.style.display = 'block';
      }

      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1500);
    }
  });

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function calculatePasswordStrength(password) {
    let score = 0;
    if (password.length >= 6) score++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) score++;
    if (password.match(/\d/) || password.match(/[^A-Za-z0-9]/)) score++;
    return Math.min(score, 3);
  }

  function initPasswordVisibilityToggles() {
    const toggles = document.querySelectorAll('.password-toggle-btn');
    toggles.forEach(toggle => {
      toggle.addEventListener('click', () => {
        const inputId = toggle.getAttribute('data-target');
        const input = document.getElementById(inputId);
        if (!input) return;

        if (input.type === 'password') {
          input.type = 'text';
          toggle.innerHTML = `<svg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'><path d='M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24'></path><line x1='1' y1='1' x2='23' y2='23'></line></svg>`;
        } else {
          input.type = 'password';
          toggle.innerHTML = `<svg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'><path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'></path><circle cx='12' cy='12' r='3'></circle></svg>`;
        }
      });
    });
  }
});
