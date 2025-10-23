const root = document.getElementById('progress-root')
const progress = new Progress(root, { value: 60 })

const valueInput = document.getElementById('valueInput')
const animateCheckbox = document.getElementById('animateCheckbox')
const hideCheckbox = document.getElementById('hideCheckbox')

valueInput.addEventListener('input', () => {
    let value = Number(valueInput.value);
    value = progress.clamp(value);
    progress.setValue(value);
    valueInput.value = value;
})

animateCheckbox.addEventListener('change', () => {
    progress.setAnimated(animateCheckbox.checked)
})

hideCheckbox.addEventListener('change', () => {
    progress.setHidden(hideCheckbox.checked)
})