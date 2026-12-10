// MOBILMENY

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

// BOKNINGSFORMULÄR

const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {
  const confirmation = document.querySelector("#confirmation");

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Hämta information från formuläret

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const date = document.querySelector("#date").value;
    const time = document.querySelector("#time").value;
    const people = document.querySelector("#people").value;

    let formIsValid = true;

    // Ta bort gamla felmeddelanden

    document.querySelectorAll(".error-message").forEach(function (message) {
      message.textContent = "";
    });

    document
      .querySelectorAll(".form-group input, .form-group select")
      .forEach(function (field) {
        field.classList.remove("error");
      });

    // Kontrollera namn

    if (name === "") {
      showError("name", "Fyll i ditt namn");
      formIsValid = false;
    }

    // Kontrollera e-post

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      showError("email", "Fyll i en giltig e-postadress");
      formIsValid = false;
    }

    // Kontrollera datum

    if (date === "") {
      showError("date", "Välj ett datum");
      formIsValid = false;
    }

    // Kontrollera antal personer

    const numberOfPeople = Number(people);

    if (
      people === "" ||
      !Number.isInteger(numberOfPeople) ||
      numberOfPeople < 1 ||
      numberOfPeople > 8
    ) {
      showError("people", "Ange 1-8 personer");
      formIsValid = false;
    }

    // Visa fel om något inte är korrekt

    if (!formIsValid) {
      return;
    }

    // Visa bokningsbekräftelse

    const heading = document.createElement("h2");
    heading.textContent = "Bokningen är mottagen!";

    const message = document.createElement("p");
    message.textContent =
      "Tack " +
      name +
      "! Vi har tagit emot din bokning för " +
      numberOfPeople +
      " personer den " +
      date +
      " kl " +
      time +
      ". Du får en bekräftelse på " +
      email +
      ".";

    confirmation.appendChild(heading);
    confirmation.appendChild(message);

    bookingForm.hidden = true;
    confirmation.hidden = false;
  });

  // Funktion som visar felmeddelanden

  function showError(fieldName, errorText) {
    const field = document.querySelector("#" + fieldName);
    const errorMessage = document.querySelector("#" + fieldName + "-error");

    field.classList.add("error");
    errorMessage.textContent = errorText;
  }
}
