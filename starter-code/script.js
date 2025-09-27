const range = document.querySelector("#range");

range.addEventListener("input", () => {
    const min = range.min
    const max = range.max
    const currentValue = range.value;

    range.style.backgroundSize = ((currentValue - min) / (max - min)) * 100 + "% 100%"
})