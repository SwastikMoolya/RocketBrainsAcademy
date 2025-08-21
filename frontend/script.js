// Blocked message
function blocked() {
  alert("🚫 Cannot be accessed since no current purchases");
}

// Handle Login
function loginUser() {
  const name = document.getElementById("name").value;
  localStorage.setItem("user", name);
  window.location.href = "dashboard.html";
}

// Greet User
if (document.getElementById("userGreeting")) {
  const user = localStorage.getItem("user") || "User";
  document.getElementById("userGreeting").textContent = "Hi " + user;
}

// Buy Course
function buyCourse(course) {
  localStorage.setItem("selectedCourse", course);
  window.location.href = "course.html";
}

// Course Title
if (document.getElementById("courseTitle")) {
  document.getElementById("courseTitle").textContent =
    localStorage.getItem("selectedCourse") || "Course";
}

// Redirect to Payment Page
function goToPayment() {
  window.location.href = "payment.html";
}

// Start Razorpay Payment
async function startPayment() {
  try {
    // 1) Create order on backend
    const orderRes = await fetch("https://rocketbrainsacademy.onrender.com/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 50000 }) // example ₹500
    });
    const orderData = await orderRes.json();

    if (!orderData.success) {
      document.getElementById("msg").textContent = "❌ Failed to create order";
      return;
    }

    // 2) Open Razorpay popup
    const options = {
      key: orderData.key_id,
      amount: orderData.amount,
      currency: orderData.currency,
      name: "Rocket Brains Academy",
      description: "Course Purchase",
      order_id: orderData.order_id,
      handler: function (response) {
        document.getElementById("msg").textContent =
          "✅ Payment Successful! ID: " + response.razorpay_payment_id;
      },
      theme: { color: "#6aa6ff" }
    };
    const rzp = new Razorpay(options);
    rzp.open();
  } catch (err) {
    console.error(err);
    document.getElementById("msg").textContent = "❌ Error starting payment";
  }
}
