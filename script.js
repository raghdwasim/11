// SMOOTH SCROLL NAV LINKS
// =========================
document.querySelectorAll(".navbar nav a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 80,
        behavior: "smooth"
      });
    }
  });
});


// =========================
// NAVBAR EFFECT ON SCROLL
// =========================
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.padding = "12px 60px";
    navbar.style.background = "rgba(10, 15, 31, 0.95)";
  } else {
    navbar.style.padding = "18px 60px";
    navbar.style.background = "rgba(10, 15, 31, 0.7)";
  }
});


// =========================
// REVEAL ANIMATION ON SCROLL
// =========================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".card, .work-card, .stat").forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(40px)";
  el.style.transition = "0.6s ease";

  observer.observe(el);
});


// =========================
// FORM VALIDATION
// =========================
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  if (name === "" || email === "" || message === "") {
    showMessage("Please fill all fields ❌", "error");
    return;
  }

  if (!email.includes("@")) {
    showMessage("Invalid email ❌", "error");
    return;
  }

  showMessage("Message sent successfully 🚀", "success");

  form.reset();
});


// =========================
// CUSTOM MESSAGE BOX
// =========================
function showMessage(text, type) {
  const msg = document.createElement("div");

  msg.textContent = text;
  msg.className = "popup-message";

  msg.style.position = "fixed";
  msg.style.bottom = "20px";
  msg.style.right = "20px";
  msg.style.padding = "15px 20px";
  msg.style.borderRadius = "10px";
  msg.style.color = "white";
  msg.style.zIndex = "9999";
  msg.style.fontSize = "14px";
  msg.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
  msg.style.backdropFilter = "blur(10px)";

  if (type === "success") {
    msg.style.background = "rgba(34, 197, 94, 0.8)";
  } else {
    msg.style.background = "rgba(239, 68, 68, 0.8)";
  }

  document.body.appendChild(msg);

  setTimeout(() => {
    msg.remove();
  }, 3000);
}


// =========================
// ACTIVE LINK ON SCROLL
// =========================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.visibility = "hidden";
    loader.style.transition = "0.5s ease";
  }, 1200);
});

window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});
const cursor = document.querySelector(".cursor");
const dot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  dot.style.left = e.clientX + "px";
  dot.style.top = e.clientY + "px";
});
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
});
const chatBtn = document.getElementById("chatBtn");
const chatWidget = document.getElementById("chatWidget");

chatBtn.addEventListener("click", () => {
  chatWidget.style.display =
    chatWidget.style.display === "block" ? "none" : "block";
});

function selectPlan(plan) {
  // بدل alert البسيط نخليه احترافي
  const msg = document.createElement("div");

  msg.innerText = `You selected ${plan} Plan 🚀`;
  msg.style.position = "fixed";
  msg.style.bottom = "20px";
  msg.style.right = "20px";
  msg.style.background = "#7c3aed";
  msg.style.color = "white";
  msg.style.padding = "15px 20px";
  msg.style.borderRadius = "10px";
  msg.style.zIndex = "9999";
  msg.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";

  document.body.appendChild(msg);

  setTimeout(() => {
    msg.remove();
  }, 2500);
}


function sendOrder() {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const plan = document.getElementById("plan").value;

  if (!name || !email) {
    alert("Please fill all fields");
    return;
  }

  const phone = "201000000000"; // 👈 حط رقمك

  const message = `
🚀 NEW CLIENT ORDER - ARISE AGENCY

👤 Name: ${name}
📧 Email: ${email}
📦 Plan: ${plan}

Please contact the client ASAP.
`;

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}




// ============================
// CREATE ORDER + SAVE CRM
// ============================
function sendOrder() {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const plan = document.getElementById("plan").value;

  if (!name || !email) {
    alert("Please fill all fields");
    return;
  }

  const order = {
    id: Date.now(),
    name,
    email,
    plan,
    date: new Date().toLocaleString()
  };

  // Save to local storage
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  // Send WhatsApp
  const phone = "201000000000";

  const message = `
🚀 NEW ORDER

Name: ${name}
Email: ${email}
Plan: ${plan}
`;

  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank");

  alert("Order saved successfully ✅");

  document.querySelector(".order-form").reset?.();
}