/* ===============================
     Login and Otp Functionality
  ================================ */

document.addEventListener("DOMContentLoaded", function () {
  // Elements
  const mobileInput = document.getElementById("inputNumber");
  const screen1 = document.getElementById("screen1");
  const screen2 = document.getElementById("screen2");
  const actionBtn = document.querySelector(".btn");
  const mobileError = document.querySelector("#screen1 #errorMsg");
  const otpError = document.querySelector("#screen2 #errorMsg");
  const mobileText = document.getElementById("mobileText");
  const otpInputs = document.querySelectorAll(".otp-inputs input");
  const changeNumber = document.querySelector(".change-number");

  // Initial state
  screen2.style.display = "none";

  // Allow only numbers in mobile input
  mobileInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
  });

  // OTP inputs
  otpInputs.forEach((input, index) => {
    input.addEventListener("input", function () {
      this.value = this.value.replace(/\D/g, "");

      if (this.value && index < otpInputs.length - 1) {
        otpInputs[index + 1].focus();
      }
    });
  });

  // Button click (Send OTP / Verify & Login)
  actionBtn.addEventListener("click", function () {
    if (screen1.style.display !== "none") {
      if (mobileInput.value.length !== 10) {
        mobileError.style.display = "block";
        return;
      }

      mobileError.style.display = "none";
      screen1.style.display = "none";
      screen2.style.display = "block";

      mobileText.innerText = "+91 " + mobileInput.value;
      actionBtn.innerText = "Verify & Login";
      return;
    }

    const otpValid = [...otpInputs].every((i) => i.value !== "");

    if (!otpValid) {
      otpError.style.display = "block";
      return;
    }

    otpError.style.display = "none";

    // Redirect to Home
    window.location.href = "dashboard.html";
  });

  // Change Number
  changeNumber.addEventListener("click", function () {
    otpInputs.forEach((i) => (i.value = ""));
    otpError.style.display = "none";
    screen2.style.display = "none";
    screen1.style.display = "block";
    actionBtn.innerText = "Send OTP";
    mobileInput.focus();
  });
});

/* ===============================
     Search Advisor Functionality
  ================================ */

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const referralBoxes = document.querySelectorAll(".referral-data");
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    referralBoxes.forEach((box) => {
      const name = box.querySelector("h3").innerText.toLowerCase();
      box.style.display = name.includes(query) ? "" : "none";
    });
  });
});

/* =========================================== 
     Selected Advisor’s name  Functionality
  =========================================== */

document.addEventListener("DOMContentLoaded", function () {
  //  SAVE CLICKED ADVISOR NAME
  const referralLinks = document.querySelectorAll(".openReferral");

  referralLinks.forEach((link) => {
    link.addEventListener("click", function () {
      const advisorName = this.querySelector(
        ".referral-box-content h3"
      )?.innerText;

      if (advisorName) {
        localStorage.setItem("selectedAdvisorName", advisorName.trim());
      }
    });
  });

  //  SHOW NAME ON ADVISOR DETAIL PAGE
  const advisorDetailName = document.querySelector(
    ".advisor-details-content h3"
  );
  const savedAdvisorName = localStorage.getItem("selectedAdvisorName");
  if (advisorDetailName && savedAdvisorName) {
    advisorDetailName.innerText = savedAdvisorName;
  }
});

/* ===============================
    Update Contact Info Functionality
  ================================ */
document.addEventListener("DOMContentLoaded", function () {
  const inputs = document.querySelectorAll(
    ".contact-tabDetails-form input[type='tel']"
  );
  const updateBtn = document.querySelector(".update-btn");

  updateBtn.disabled = true;

  inputs.forEach((input) => {
    const error = document.createElement("small");
    error.className = "error-msg";
    error.style.display = "none";
    input.parentElement.appendChild(error);

    input.addEventListener("input", function () {
      this.value = this.value.replace(/\D/g, "");
      if (this.value.length > 0 && this.value.length < 10) {
        error.innerText = "Mobile number is invalid.";
        error.style.display = "block";
        this.style.borderColor = "#f00";
      } else {
        error.style.display = "none";
        this.style.borderColor = "#e4e4e4";
      }
      validateAllInputs();
    });
  });

  function validateAllInputs() {
    let allValid = true;

    inputs.forEach((input) => {
      if (input.value.length !== 10) {
        allValid = false;
      }
    });

    if (allValid) {
      updateBtn.disabled = false;
    } else {
      updateBtn.disabled = true;
    }
  }

  updateBtn.addEventListener("click", function (e) {
    e.preventDefault();

    // Bootstrap modal show
    const thankYouModal = new bootstrap.Modal(
      document.getElementById("exampleModal")
    );
    thankYouModal.show();
  });
});
