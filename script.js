function showWelcome(){
  document.getElementById("welcome-text").textContent = "أهلاً بيك في صفحتي! ي ✨";
}

function changeBackground(){
  document.body.style.backgroundColor = 
    document.body.style.backgroundColor === "rgb(15, 23, 42)" ? "#4c1d95" : "#0f172a";
}

function toggleSkills(){
  var section = document.getElementById("skills-section");
  if(section.style.display === "none"){
    section.style.display = "block";
  } else {
    section.style.display = "none";
  }
}
