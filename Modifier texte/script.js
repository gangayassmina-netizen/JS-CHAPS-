let titre = document.getElementById("titre");
let image = document.querySelector("img");
let bouton = document.querySelector(".btn");

// bouton.addEventListener("click", function() {
//   titre.innerText = "Titre modifié !";
//   titre.classList.toggle("highlight");
//   image.setAttribute("src", "photo.png");
//   image.setAttribute("alt", "Nouvelle image");
// });




bouton.addEventListener("click", function() {
      // إذا كان العنوان هو "Ancien titre" => بدلو
      if (titre.innerText === "Ancien titre") {
        titre.innerText = "Titre modifié 🎉";
        titre.classList.add("highlight");
        image.setAttribute("src", "photo.png");
        image.setAttribute("alt", "Nouvelle image");
      } 
      // وإلا رجّعو للحالة الأصلية
      else {
        titre.innerText = "Ancien titre";
        titre.classList.remove("highlight");
        image.setAttribute("src", "ancienne.png");
        image.setAttribute("alt", "Ancienne image");
      }
    });