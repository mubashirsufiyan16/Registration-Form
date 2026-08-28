const form = document.querySelector(".myForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const firstName = document.querySelector("#firstName").value;
  const lastName = document.querySelector("#lastName").value;
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;
  const confirmPassword = document.querySelector("#confirmPassword").value;


  const formData = {
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
  };
  localStorage.setItem("Form Data", JSON.stringify(formData));
  form.reset()
});
