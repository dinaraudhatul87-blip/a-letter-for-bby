const message = ` selamat tanggal 31 babyy, kali ini ucapinnya lewat sini yaa hehe, i just want you to know, i still feel lucky to have someone like you.\n\nWe both tried. We both cared. you stayed, even when i was hard to love.\nkita uda sering berantem, tapi kita masih bisa buat tetap jalan bareng dan hal' yang udah kita lewatin bisa dijadiin pelajaran buat kita perbaiki diri to deserve each other. mau gimanapun masalahnya tolong jangan nyerah ya baby? in every life, in every way, in every version of me, it's always gonna be u. i love you, apapun tentang baby i still fall in love.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
