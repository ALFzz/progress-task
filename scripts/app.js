const root = document.getElementById('progress-root')
const progress = new Progress(root, { value: 60 })

const valueInput = document.getElementById('valueInput')
const animateCheckbox = document.getElementById('animateCheckbox')
const hideCheckbox = document.getElementById('hideCheckbox')

valueInput.addEventListener('change', () => {
    progress.setValue(Number(valueInput.value))
})

animateCheckbox.addEventListener('change', () => {
    progress.setAnimated(animateCheckbox.checked)
})

hideCheckbox.addEventListener('change', () => {
    progress.setHidden(hideCheckbox.checked)
})