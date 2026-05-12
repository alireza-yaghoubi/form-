function cilicHandeler(element) {
  // دریافت محتوای دکمه
  const buttonText = element.innerText;
  console.log(`${buttonText} clicked`);
  
  // تغییر کلاس بین دو باکس
  const boxes = document.querySelectorAll('.box_form');
  if(buttonText === "Login") {
    boxes[0].classList.add('on');
    boxes[1].classList.remove('on');
  } else {
    boxes[0].classList.remove('on');
    boxes[1].classList.add('on');
  }
}