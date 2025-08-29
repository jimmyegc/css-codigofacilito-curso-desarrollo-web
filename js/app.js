
(function () {
  const links = document.querySelectorAll(".close");

  links.forEach(el => {
    el.addEventListener("click", function (ev) {
      let container = document.querySelector(".content");
      ev.preventDefault();
      container.classList.remove("animate__fadeInDown");
      container.classList.remove("animate__animated");
      container.classList.add("animate__fadeOutUp");
      container.classList.add("animate__animated");
      setTimeout(() => {
        location.href = this.href;
      }, 900);
      return false;
    })
  })

})();


/* let celdas = document.querySelectorAll('td')

celdas.forEach(td => {
  td.addEventListener('click', () => {
    console.log(this)
  })
}) */