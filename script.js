 const form = document.getElementById("quoteForm");
  const msg = document.getElementById("msg");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
      name: document.getElementById("name").value,
      location: document.getElementById("location").value,
      service: document.getElementById("service").value,
      budget: document.getElementById("budget").value
    };

    console.log("Quote Request:", data);

    msg.classList.remove("d-none");
    form.reset();
  });

