var contactNameInput = document.getElementById("contactName");
var contactPhoneInput = document.getElementById("contactPhone");
var contactEmailInput = document.getElementById("contactEmail");
var contactAddressInput = document.getElementById("contactAddress");
var contactGroupInput = document.getElementById("contactGroup");
var contactNotesInput = document.getElementById("contactNotes");
var contactFavoriteInput = document.getElementById("contactFavorite");
var contactEmergencyInput = document.getElementById("contactEmergency");
var contactData = document.getElementById("contactData");
var avatarFav = document.getElementById("avatarFav");
var avatarEmergency = document.getElementById("avatarEmergency");
var totalContact = document.getElementById("totalContact");
var favRight = document.getElementById("favRight");
var emergencyRight = document.getElementById("emergencyRight");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var currentIndex = 0;
var searchCount = document.getElementById("searchCount");
var searchInput = document.getElementById("searchContact");

var contacts = getLocalStorage();

function getLocalStorage() {
  if (localStorage.getItem("contacts")) {
    return JSON.parse(localStorage.getItem("contacts"));
  } else return [];
}

displayContact();

function addContact() {
  var isNameValid = validateName();
  var isPhoneValid = validatePhone();
  if (isNameValid && isPhoneValid) {
    var contact = {
      name: contactNameInput.value,
      phone: contactPhoneInput.value,
      email: contactEmailInput.value,
      address: contactAddressInput.value,
      group: contactGroupInput.value,
      notes: contactNotesInput.value,
      favorite: contactFavoriteInput.checked,
      emergency: contactEmergencyInput.checked,
    };
    contacts.push(contact);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContact();
    clear();
    resetValidation();
    Swal.fire({
      icon: "success",
      title: "Contact Added!",
      text: "The contact has been saved successfully.",
      timer: 1500,
      showConfirmButton: false,
    });

    // قفل المودال بعد النجاح
    var modalElement = document.getElementById("staticBackdrop");
    var modal = bootstrap.Modal.getInstance(modalElement);

    if (modal) {
      modal.hide();
    }
  } else if (!isNameValid) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Please enter a valid name.",
    });
  } else if (!isPhoneValid) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number.",
    });
  }
}

function displayContact() {
  var box = "";
  for (var i = 0; i < contacts.length; i++) {
    box += `
                    <div class="col-md-6 mt-2">
                  <div class="contact-card h-100">
                    <!-- Header -->
                    <div class="card-body">
                      <div class="d-flex">
                        <!-- Avatar -->
                        <div class="avatar-box position-relative">
                          <div class="avatar">${createAvatar(contacts[i].name)}</div>

                          <!-- Favorite -->
                          ${
                            contacts[i].favorite
                              ? `<div class="avatar-favorite">
                            <i class="fa-solid fa-star"></i>
                          </div>`
                              : ""
                          }

                          <!-- Emergency -->
                          ${
                            contacts[i].emergency
                              ? `<div class="avatar-emergency">
                            <i class="fa-solid fa-heart-pulse"></i>
                          </div>`
                              : ""
                          }
                        </div>

                        <!-- Info -->
                        <div class="ms-3 flex-grow-1">
                          <h5 class="contact-name">${contacts[i].name}</h5>

                          <div class="d-flex align-items-center mt-2">
                            <div class="icon-box phone">
                              <i class="fa-solid fa-phone"></i>
                            </div>

                            <span class="contact-phone">${contacts[i].phone}</span>
                          </div>
                        </div>
                      </div>

                      <!-- Details -->

                      <div class="contact-details mt-4">
                        <div class="detail-item">
                          <div class="icon-box email">
                            <i class="fa-solid fa-envelope"></i>
                          </div>

                          <span>${contacts[i].email}</span>
                        </div>

                        <div class="detail-item">
                          <div class="icon-box location">
                            <i class="fa-solid fa-location-dot"></i>
                          </div>

                          <span>${contacts[i].address}</span>
                        </div>
                      </div>

                      <!-- Badges -->

                      <div class="mt-4">
                        <span class="badge family-badge">${contacts[i].group}</span>

                        ${
                          contacts[i].emergency
                            ? `<span class="badge emergency-badge">
                          <i class="fa-solid fa-heart-pulse me-1"></i>

                          Emergency
                        </span>`
                            : ""
                        }
                      </div>
                    </div>

                    <!-- Footer -->

                    <div class="card-footer-custom">
                      <div>
                        <a href="tel:${contacts[i].phone}" class="action-btn call">
                          <i class="fa-solid fa-phone"></i>
                        </a>

                        <a href="mailto:${contacts[i].email}" class="action-btn email-btn">
                          <i class="fa-solid fa-envelope"></i>
                        </a>
                      </div>

                      <div>
                        ${
                          contacts[i].favorite
                            ? `<button onclick="toggleFav(${i})" class="action-btn favorite">
                          <i class="fa-solid fa-star"></i>
                        </button>`
                            : `<button onclick="toggleFav(${i})" class="action-btn non-favorite">
                          <i class="fa-regular fa-star"></i>
                        </button>`
                        }

                        ${
                          contacts[i].emergency
                            ? `<button onclick="toggleEmergency(${i})" class="action-btn emergency">
                          <i class="fa-solid fa-heart-pulse"></i>
                        </button>`
                            : `<button onclick="toggleEmergency(${i})" class="action-btn non-emergency">
                          <i class="fa-regular fa-heart"></i>
                        </button>`
                        }

                        <button onclick="returnToUpdate(${i})" data-bs-toggle="modal"
                          data-bs-target="#staticBackdrop" class="action-btn edit">
                          <i class="fa-solid fa-pen"></i>
                        </button>

                        <button onclick="deleteContact(${i})" class="action-btn delete">
                          <i class="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
    `;
  }
  contactData.innerHTML = box;
  displayCounters();
  displayFavRight();
  displayEmergencyRight();
  searchCounter();
}

function clear() {
  contactNameInput.value = "";
  contactPhoneInput.value = "";
  contactEmailInput.value = "";
  contactAddressInput.value = "";
  contactGroupInput.value = "";
  contactNotesInput.value = "";
  contactFavoriteInput.checked = false;
  contactEmergencyInput.checked = false;
}

function createAvatar(name) {
  var avatarName = name.trim().split(" ");

  var firstLetter = avatarName[0].charAt(0).toUpperCase();
  var lastLetter = "";

  if (avatarName.length > 1) {
    lastLetter = avatarName[1].charAt(0).toUpperCase();
  }

  return firstLetter + lastLetter;
}

var favCounter = [];
var emergencyCounter = [];

function topCounter() {
  favCounter = [];
  emergencyCounter = [];
  var totalCounter = contacts.length;
  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].favorite) {
      favCounter.push(contacts[i]);
    }
    if (contacts[i].emergency) {
      emergencyCounter.push(contacts[i]);
    }
  }
  return {
    totalCounter: totalCounter,
    favCounter: favCounter.length,
    emergencyCounter: emergencyCounter.length,
  };
}

function displayCounters() {
  var {
    totalCounter: total,
    favCounter: fav,
    emergencyCounter: emergency,
  } = topCounter();
  totalContact.textContent = total;
  favContact.textContent = fav;
  emergencyContact.textContent = emergency;
}

function displayFavRight() {
  var box = "";

  if (favCounter.length > 0) {
    for (var i = 0; i < favCounter.length; i++) {
      box += `
        <div class="fav-contact-item d-flex align-items-center gap-3 p-2 rounded-4">
            <div class="fav-avatar">
              ${createAvatar(favCounter[i].name)}
            </div>
          <div class="fav-info flex-grow-1 overflow-hidden">
            <h4 class="fav-name mb-1">
              ${favCounter[i].name}
            </h4>
            <p class="fav-phone mb-0">
              ${favCounter[i].phone}
            </p>
          </div>

          <a href="tel:${favCounter[i].phone}" class="fav-call-btn">
            <i class="fa-solid fa-phone"></i>
          </a>

        </div>
      `;
    }
  } else {
    box = `
      <p class="text-muted p-3 fw-bold opacity-50 d-flex justify-content-center align-items-center">
        No favorites yet
      </p>
    `;
  }

  favRight.innerHTML = box;
}

function displayEmergencyRight() {
  var box = "";

  if (emergencyCounter.length > 0) {
    for (var i = 0; i < emergencyCounter.length; i++) {
      box += `
        <div class="emg-contact-item d-flex align-items-center gap-3 p-2 rounded-4">

          <div>
            <div class="emg-avatar">
              ${createAvatar(emergencyCounter[i].name)}
            </div>
          </div>

          <div class="emg-info flex-grow-1 overflow-hidden">
            <h4 class="emg-name mb-1">
              ${emergencyCounter[i].name}
            </h4>

            <p class="emg-phone mb-0">
              ${emergencyCounter[i].phone}
            </p>
          </div>

          <a href="tel:${emergencyCounter[i].phone}" class="emg-call-btn">
            <i class="fa-solid fa-phone"></i>
          </a>

        </div>
      `;
    }
  } else {
    box = `
      <p class="text-muted p-3 card-text fw-bold fs-mid opacity-50 d-flex justify-content-center align-items-center">
        No emergency contacts
      </p>
    `;
  }

  emergencyRight.innerHTML = box;
}

function deleteContact(index) {
  contacts.splice(index, 1);
  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContact();
}

function searchCounter() {
  searchCount.innerHTML = `Manage and organize your ${contacts.length} contacts`;
}

function returnToUpdate(index) {
  currentIndex = index;
  contactNameInput.value = contacts[index].name;
  contactPhoneInput.value = contacts[index].phone;
  contactEmailInput.value = contacts[index].email;
  contactAddressInput.value = contacts[index].address;
  contactGroupInput.value = contacts[index].group;
  contactNotesInput.value = contacts[index].notes;
  contactFavoriteInput.checked = contacts[index].favorite;
  contactEmergencyInput.checked = contacts[index].emergency;

  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
}

function updateContact() {
  var isNameValid = validateName();
  var isPhoneValid = validatePhone();

  if (isNameValid && isPhoneValid) {
    var contact = {
      name: contactNameInput.value,
      phone: contactPhoneInput.value,
      email: contactEmailInput.value,
      address: contactAddressInput.value,
      group: contactGroupInput.value,
      notes: contactNotesInput.value,
      favorite: contactFavoriteInput.checked,
      emergency: contactEmergencyInput.checked,
    };

    contacts.splice(currentIndex, 1, contact);

    localStorage.setItem("contacts", JSON.stringify(contacts));

    displayContact();
    clear();

    updateBtn.classList.add("d-none");
    addBtn.classList.remove("d-none");

    Swal.fire({
      icon: "success",
      title: "Contact Updated!",
      text: "The contact has been updated successfully.",
      timer: 1500,
      showConfirmButton: false,
    });

    var modalElement = document.getElementById("staticBackdrop");
    var modal = bootstrap.Modal.getInstance(modalElement);

    if (modal) {
      modal.hide();
    }
  } else if (!isNameValid) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Please enter a valid name.",
    });
  } else if (!isPhoneValid) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number.",
    });
  }
}

function toggleFav(index) {
  contacts[index].favorite = !contacts[index].favorite;

  localStorage.setItem("contacts", JSON.stringify(contacts));

  displayContact();
}

function toggleEmergency(index) {
  contacts[index].emergency = !contacts[index].emergency;

  localStorage.setItem("contacts", JSON.stringify(contacts));

  displayContact();
}

function search() {
  var text = searchInput.value.toLowerCase();

  var box = "";

  for (var i = 0; i < contacts.length; i++) {
    if (
      contacts[i].name.toLowerCase().includes(text) ||
      contacts[i].phone.includes(text) ||
      contacts[i].email.includes(text)
    ) {
      box += `
    <div class="col-md-6 mt-2">
                  <div class="contact-card h-100">
                    <!-- Header -->
                    <div class="card-body">
                      <div class="d-flex">
                        <!-- Avatar -->
                        <div class="avatar-box position-relative">
                          <div class="avatar">${createAvatar(contacts[i].name)}</div>

                          <!-- Favorite -->
                          ${
                            contacts[i].favorite
                              ? `<div class="avatar-favorite">
                            <i class="fa-solid fa-star"></i>
                          </div>`
                              : ""
                          }

                          <!-- Emergency -->
                          ${
                            contacts[i].emergency
                              ? `<div class="avatar-emergency">
                            <i class="fa-solid fa-heart-pulse"></i>
                          </div>`
                              : ""
                          }
                        </div>

                        <!-- Info -->
                        <div class="ms-3 flex-grow-1">
                          <h5 class="contact-name">${contacts[i].name}</h5>

                          <div class="d-flex align-items-center mt-2">
                            <div class="icon-box phone">
                              <i class="fa-solid fa-phone"></i>
                            </div>

                            <span class="contact-phone">${contacts[i].phone}</span>
                          </div>
                        </div>
                      </div>

                      <!-- Details -->

                      <div class="contact-details mt-4">
                        <div class="detail-item">
                          <div class="icon-box email">
                            <i class="fa-solid fa-envelope"></i>
                          </div>

                          <span>${contacts[i].email}</span>
                        </div>

                        <div class="detail-item">
                          <div class="icon-box location">
                            <i class="fa-solid fa-location-dot"></i>
                          </div>

                          <span>${contacts[i].address}</span>
                        </div>
                      </div>

                      <!-- Badges -->

                      <div class="mt-4">
                        <span class="badge family-badge">${contacts[i].group}</span>

                        ${
                          contacts[i].emergency
                            ? `<span class="badge emergency-badge">
                          <i class="fa-solid fa-heart-pulse me-1"></i>

                          Emergency
                        </span>`
                            : ""
                        }
                      </div>
                    </div>

                    <!-- Footer -->

                    <div class="card-footer-custom">
                      <div>
                        <a href="tel:${contacts[i].phone}" class="action-btn call">
                          <i class="fa-solid fa-phone"></i>
                        </a>

                        <a href="mailto:${contacts[i].email}" class="action-btn email-btn">
                          <i class="fa-solid fa-envelope"></i>
                        </a>
                      </div>

                      <div>
                        ${
                          contacts[i].favorite
                            ? `<button class="action-btn favorite">
                          <i class="fa-solid fa-star"></i>
                        </button>`
                            : `<button class="action-btn non-favorite">
                          <i class="fa-regular fa-star"></i>
                        </button>`
                        }

                        ${
                          contacts[i].emergency
                            ? `<button class="action-btn emergency">
                          <i class="fa-solid fa-heart-pulse"></i>
                        </button>`
                            : `<button class="action-btn non-emergency">
                          <i class="fa-regular fa-heart"></i>
                        </button>`
                        }

                        <button onclick="returnToUpdate(${i})" data-bs-toggle="modal"
                          data-bs-target="#staticBackdrop" class="action-btn edit">
                          <i class="fa-solid fa-pen"></i>
                        </button>

                        <button onclick="deleteContact(${i})" class="action-btn delete">
                          <i class="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
    `;
    }
  }
  if (box == "") {
    contactData.innerHTML = `
    <div class="text-center py-5">
                  <div
                    class="empty-icon mx-auto mb-4 d-flex align-items-center justify-content-center"
                  >
                    <i class="fa-solid fa-address-book"></i>
                  </div>

                  <h5 class="mb-2 text-secondary fw-semibold fs-6">
                    No contacts found
                  </h5>

                  <p class="text-muted fs-mid fw-bold fw-muted opacity-50 mb-0">
                    Click "Add Contact" to get started
                  </p>
                </div>
    `;
  } else {
    contactData.innerHTML = box;
  }
}

// validation

function validateName() {
  var pattern = /^[A-Z][A-Za-z ]{3,30}$/;
  var text = contactNameInput.value.trim();
  var contactNameError = document.getElementById("contactNameError"); // عرفناه جوة لوكال عشان مش هستخدمه تاني في اي حته

  if (pattern.test(text)) {
    contactNameInput.classList.add("is-valid");
    contactNameInput.classList.remove("is-invalid");
    contactNameError.classList.add("d-none");
    return true; //عشان اعرف اعمل بيها if condition فوق
  } else {
    contactNameInput.classList.remove("is-valid");
    contactNameInput.classList.add("is-invalid");
    contactNameError.classList.remove("d-none");
    return false;
  }
}

function validatePhone() {
  var pattern = /^01[0125]\d{8}$/;
  var text = contactPhoneInput.value.trim();
  var contactPhoneError = document.getElementById("contactPhoneError");

  if (pattern.test(text)) {
    contactPhoneInput.classList.add("is-valid");
    contactPhoneInput.classList.remove("is-invalid");
    contactPhoneError.classList.add("d-none");
    return true;
  } else {
    contactPhoneInput.classList.remove("is-valid");
    contactPhoneInput.classList.add("is-invalid");
    contactPhoneError.classList.remove("d-none");
    return false;
  }
}

function validateEmail() {
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var text = contactEmailInput.value.trim();
  var contactEmailError = document.getElementById("contactEmailError");

  // عشان الايميل اختياري حطينا اول شرط عشان تبقي دايما ترو
  if (text === "" || pattern.test(text)) {
    contactEmailInput.classList.add("is-valid");
    contactEmailInput.classList.remove("is-invalid");
    contactEmailError.classList.add("d-none");
    return true;
  } else {
    contactEmailInput.classList.remove("is-valid");
    contactEmailInput.classList.add("is-invalid");
    contactEmailError.classList.remove("d-none");
    return false;
  }
}

function resetValidation() {
  contactNameInput.classList.remove("is-valid", "is-invalid");
  contactPhoneInput.classList.remove("is-valid", "is-invalid");
  contactEmailInput.classList.remove("is-valid", "is-invalid");

  document.getElementById("contactNameError").classList.add("d-none");
  document.getElementById("contactPhoneError").classList.add("d-none");
  document.getElementById("contactEmailError").classList.add("d-none");
}

var form = document.querySelector("form");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (updateBtn.classList.contains("d-none")) {
    addContact();
  } else {
    updateContact();
  }
});
