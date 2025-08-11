







let p_p = document.querySelector(".p_p");
let btn = document.querySelector("button");
function toggleFontSize() {
   // هنا بنقرأ الفونت سايز لأول باراجراف


   if (p_p.style.fontSize == "16px") { // لو صغير → كبره

      p_p.style.fontSize = "24px";

   } else { // لو كبير → صغره

      p_p.style.fontSize = "16px";

   }
}

btn.addEventListener("click", toggleFontSize);
