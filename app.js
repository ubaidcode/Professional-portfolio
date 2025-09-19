// alert('Welcome to my Website')



//   const btn = document.querySelector('button');
//   btn.onmouseover = () => {
//     btn.style.transform = 'scale(1.05)';
//     btn.style.boxShadow = '0 0 20px #00ffccaa, 0 0 40px #00ffcc66';
//     btn.style.background = 'linear-gradient(135deg, #111, #222)';
//   };
//   btn.onmouseout = () => {
//     btn.style.transform = 'scale(1)';
//     btn.style.boxShadow = '0 0 10px #00ffcc66, 0 0 20px #00ffcc33';
//     btn.style.background = 'linear-gradient(135deg, #1f1f1f, #2c2c2c)';
//   };

// const btn = document.querySelector('button');
//   btn.onmouseover = () => {
//     btn.style.transform = 'scale(1.05)';
//     btn.style.boxShadow = '0 0 20px #00ffccaa, 0 0 40px #00ffcc66';
//     btn.style.background = 'linear-gradient(135deg, #111, #222)';
//   };
//   btn.onmouseout = () => {
//     btn.style.transform = 'scale(1)';
//     btn.style.boxShadow = '0 0 10px #00ffcc66, 0 0 20px #00ffcc33';
//     btn.style.background = 'linear-gradient(135deg, #1f1f1f, #2c2c2c)';
//   };
document.querySelectorAll(".icon").forEach(icon => {
    icon.addEventListener("mouseover", () => {
      icon.style.color = icon.getAttribute("data-color");
      icon.style.textShadow = icon.getAttribute("data-shadow");
    });
    icon.addEventListener("mouseout", () => {
      icon.style.color = "#fff";
      icon.style.textShadow = "none";
    });
  });
  function fd() {
      let a = prompt('Send Feedback', 'Good');
      if (a) {
        alert("✅ Thank you for your feedback 👉 " + a);
      } else {
        alert("⚠️ You didn’t provide feedback.");
      }
    }
  function fd() {
    let a = prompt('Send Feedback','Good')
    alert("Thank you for send this feedback "+"👉👉 " +" "+ a +" ")
}
  // function toggleMenu() {
  //   document.getElementById("navLinks").classList.toggle("active");
  // }
