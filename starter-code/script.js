const slider = document.querySelector("#range");
const passwordDisplay = document.querySelector("#password");
const copyBtn = document.querySelector("#copy");
const lengthOut = document.querySelector("#length");
const options = document.querySelectorAll("#options input");
const strengthIndicator = document.querySelector("#str-ind");
const strengthBars = document.querySelector("#str-bars");
const generateBtn = document.querySelector("#btn");

let characters = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "~!@#$%^&*()_-+=`{}[]|:;\"'<>,.?/"
}

slider.addEventListener("input", () => {
    const length = Number(slider.value);

    const min = slider.min
    const max = slider.max
    const currentValue = slider.value;

    slider.style.backgroundSize = ((currentValue - min) / (max - min)) * 100 + "% 100%"

    lengthOut.textContent = length;

    if (length > 0) {
        passwordDisplay.disabled = false;
        passwordDisplay.style.color = 'rgb(230, 229, 234)';
    } else {
        passwordDisplay.disabled = true;
        passwordDisplay.style.color = 'rgb(84, 83, 91)';

    }

    if (1 < length < 4) {
        strengthIndicator.textContent = 'Too weak!'
        strengthBars.classList.add("tWeak");
        strengthBars.classList.remove("weak");
        strengthBars.classList.remove("medium");
        strengthBars.classList.remove("strong");
    }

    if (length > 4) {
        strengthIndicator.textContent = 'weak'
        strengthBars.classList.remove("tWeak");
        strengthBars.classList.add("weak");
        strengthBars.classList.remove("medium");
        strengthBars.classList.remove("strong");
    }


    if (length > 9) {
        strengthIndicator.textContent = 'medium'
        strengthBars.classList.add("medium");
        strengthBars.classList.remove("weak");
        strengthBars.classList.remove("tWeak");
        strengthBars.classList.remove("strong");
    }

    if (length > 14) {
        strengthIndicator.textContent = 'strong'
        strengthBars.classList.add("strong");
        strengthBars.classList.remove("weak");
        strengthBars.classList.remove("medium");
        strengthBars.classList.remove("tWeak");
    }

    generatePassword();

})

const generatePassword = () => {
    let chars = "";
    let rand = "";
    const length = Number(slider.value);


    options.forEach((option) => {
        if (option.checked) {
            chars += characters[option.id]
        }
    })

    for (let i = 0; i < length; i++) {
        rand += chars[Math.floor(Math.random() * chars.length)]
    }

    options.forEach((option) => {
        if (option.checked) {
            passwordDisplay.value = rand;
        }
    })

}

generateBtn.addEventListener("click", generatePassword)

copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(passwordDisplay.value);
})