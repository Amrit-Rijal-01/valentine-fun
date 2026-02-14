let counter = 0;
const first = {
  count: 1,
  link: './assets/1.gif',
  noText: 'No'
};
const secondGif = {
  count: 2,
  link: './assets/2.gif',
  noText: 'Are you sure?'
};
const thirdGif = {
  count: 3,
  link: './assets/3.gif',
  noText: 'Pretty please... 🥺'
};
const forthGif = {
  count: 4,
  link: './assets/4.gif',
  noText: 'If you say no, I will be really sad...'
};


const fifthGif = {
  count: 5,
  link: './assets/5.gif',
  noText: "Don't do this to me...💔"
}

const finalNoGif = {
  count: 6,
  link: './assets/6.gif',
  noText: "Last chance 🥺"
}

function moveNo() {
  const noBtn = document.querySelector(".no-btn");
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
  
  noBtn.style.position = 'fixed';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
}

function showYes() {
  document.querySelector(".main-container").style.display = "none";
  const yesContainer = document.querySelector(".yes-container");
  yesContainer.style.display = "flex";
}

function change() {
  counter++;

  const gifData = [first, secondGif, thirdGif, forthGif, fifthGif, finalNoGif];
  const noBtn = document.querySelector(".no-btn");
  const yesBtn = document.querySelector(".yes-btn");
  const mainImg = document.querySelector(".gif-container img");

  if (counter >= 6) {
    moveNo();
    return;
  }

  if (counter < gifData.length) {
    noBtn.innerText = gifData[counter].noText;
    if (gifData[counter].link) {
      mainImg.src = gifData[counter].link;
    }
    
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    const maxFontSize = window.innerWidth * 0.15; // Cap at 15% of screen width
    
    if (currentSize < maxFontSize) {
      yesBtn.style.fontSize = (currentSize * 1.4) + "px";
      yesBtn.style.padding = (parseFloat(window.getComputedStyle(yesBtn).paddingTop) * 1.2) + "px " + (parseFloat(window.getComputedStyle(yesBtn).paddingLeft) * 1.2) + "px";
    }
    
    yesBtn.style.maxWidth = "90vw";
    yesBtn.style.wordBreak = "break-word";

    const noSize = parseFloat(window.getComputedStyle(noBtn).fontSize);
    if (noSize > 5) { 
      noBtn.style.fontSize = (noSize * 0.9) + "px";
      noBtn.style.padding = (parseFloat(window.getComputedStyle(noBtn).paddingTop) * 0.8) + "px " + (parseFloat(window.getComputedStyle(noBtn).paddingLeft) * 0.8) + "px";
    }
  }
}