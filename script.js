document.querySelector(".admissionForm").addEventListener("submit", function(e) {
  e.preventDefault(); 

  let name = document.getElementById("name").value.trim();
  let fName = document.getElementById("father").value.trim();
  let course = document.getElementById("course").value.trim();
  let contact = document.getElementById("contact").value.trim();
  let address = document.getElementById("address").value.trim();

  if (!name || !fName || !course || !contact || !address) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Please fill all required fields before submitting!",
    });
    return;
  }
});
