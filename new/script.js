
//this script have an infinite loop, but shouldn't freeze the browser
//this line allow infinite loop in codepen during a period of time
window.CP.PenTimer.MAX_TIME_IN_LOOP_WO_EXIT = 300000;
//----------------------------------------------------------------
const Type = (words, elementId) => {
const htmlDom = document.getElementById(elementId);
const delay = (time) => {
return new Promise((resolve) => {
  setTimeout(() => {
    resolve("termino delay tiempo: " + time);
  }, time);
});
};
const eraser = (htmlDom) => {
return new Promise(async (resolve) => {
  const wordOriginalLength = htmlDom.innerText.length;
  for (let i = 0; i < wordOriginalLength; i++) {
    await delay(40);
    let erasedWord = htmlDom.innerText.slice(0, -1);
    htmlDom.innerText = erasedWord;
    if (wordOriginalLength - 1 === i) {
      resolve(true);
    }
  }
});
};
const blinking = (htmlDom, times) => {
return new Promise(async (resolve) => {
  for (let i = 0; i < times; i++) {
    await delay(400);
    let content = htmlDom.innerText.split("");
    content.at(-1) === "|"
      ? (htmlDom.innerText = htmlDom.innerText.slice(0, -1))
      : (htmlDom.innerText += "|");
    if (i === times - 1) {
      const r = await eraser(htmlDom);
      resolve(true);
    }
  }
});
};
const writter = (word) => {
return new Promise(async (resolve) => {
  const wordArray = word.split("");
  let storeWord = "";
  for (let i = 0; i <= wordArray.length; i++) {
    await delay(50);
    storeWord += wordArray[i];
    if (i === wordArray.length) {
      const r = await blinking(htmlDom, 11);
      resolve(true);
    } else {
      htmlDom.innerText = storeWord + "|";
    }
  }
});
};
const init = (words) => {
return new Promise(async (resolve) => {
  for (let i = 0; i < words.length; i++) {
    const r = await writter(words[i]);
    if (i === words.length - 1) {
      resolve(true);
    }
  }
});
};
const loop = async (words) => {
while (1 === 1) {
  await init(words);
}
};
loop(words);
};
Type(
[
"software developer",
"IT specialist"
],
"resume-subtitle"
);

