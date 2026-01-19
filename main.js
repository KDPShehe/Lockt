const currentLang = localStorage.getItem('language') || 'en'
document.title = langArr['site_title'][currentLang]

const optionsBut = document.getElementById('options-but')

if (optionsBut) {
    optionsBut.addEventListener('click', () => {
    const optionBox = document.querySelector('.options-box')

    optionBox.classList.toggle('show')
    optionsBut.classList.toggle('active')
    })
}

// Animations nav-menu
const faqBut = document.querySelector('.faq-img-hover')
const faqImg = document.querySelector('.faq-img')
const historyBut = document.querySelector('.history-img-hover')
const historyImg = document.querySelector('.history-img')
const historyMenu = document.querySelector('.history-menu')
const historyList = document.querySelector('.history-list')

let isForward = true

if (faqBut) {
    faqBut.addEventListener('click', () => {
    faqImg.classList.add('anim-bounce')
    faqBut.classList.add('anim-bounce')

    window.location.href = 'faq.html'

    faqImg.addEventListener('animationend', () => {
        faqImg.classList.remove('anim-bounce')
        faqBut.classList.remove('anim-bounce')
    }, {once: true})
    })
}

if (historyBut) {
    historyBut.addEventListener('click', () => {
    const classToAdd = isForward ? 'anim-stand-up' : 'anim-stand-down'

    historyImg.classList.add(classToAdd)
    historyBut.classList.add(classToAdd)

    if (classToAdd === 'anim-stand-up') {
        historyMenu.classList.add('show')
    } else {
        historyMenu.classList.remove('show')
    }

    isForward = !isForward

    historyImg.addEventListener('animationend', () => {
        historyImg.classList.remove(classToAdd)
        historyBut.classList.remove(classToAdd)
    }, {once: true})
})
}

document.addEventListener('click', (event) => {
    if (!event.target.closest('.history-img-hover') && !event.target.closest('.history-menu')) {
        if (isForward === false) {
        const classToAdd = isForward ? 'anim-stand-up' : 'anim-stand-down'
        historyMenu.classList.remove('show')

        historyImg.classList.add(classToAdd)
        historyBut.classList.add(classToAdd)

        isForward = !isForward

        historyImg.addEventListener('animationend', () => {
            historyImg.classList.remove(classToAdd)
            historyBut.classList.remove(classToAdd)
        }, {once: true})
        }
    }
})

if (historyList) {
    historyList.addEventListener('click', (e) => {
    if (e.target.closest('.copy-btn')) {
        const btn = e.target.closest('.copy-btn')
        const btnImg = btn.querySelector('.copy-img-history')

        btnImg.classList.add('anim-bounce')

        const passwordCopy = btn.dataset.pass
        navigator.clipboard.writeText(passwordCopy)

        const parent = btn.parentElement
        const message = parent.querySelector('.copy-message-history')

        message.classList.add('show')
        
        btnImg.addEventListener('animationend', () => {
            btnImg.classList.remove('anim-bounce')
        }, { once: true })

        setTimeout(() => {
            message.classList.remove('show')
        }, 2000)
    }
    })
}


// Scroll animation
const label = document.querySelectorAll('.scroll-animate')

const animObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('anim-label')

            animObserver.unobserve(entry.target)
        }
    })
}, {
    threshold: 0.4
})

label.forEach(el => {animObserver.observe(el)})


// Slider animation and password length
const lengthSlider = document.getElementById('length-slider')
const lengthInput = document.getElementById('pass-lenght')
let passwordLength = localStorage.getItem('passwordLength') || 12

if (lengthSlider) {
    lengthSlider.value = passwordLength
}
if (lengthInput) {
    lengthInput.value = passwordLength
}


function updateSliderFill(value) {
    const valPercent = (value - lengthSlider.min) / (lengthSlider.max - lengthSlider.min) * 100

    lengthSlider.style.background = `linear-gradient(to right, #3b82f6 ${valPercent}%, #334155 ${valPercent}%)`
}

if (lengthSlider) {
    lengthSlider.addEventListener('input', (e) => {
    let value = e.target.value

    lengthInput.value = value

    localStorage.setItem('passwordLength', value)

    updateSliderFill(value)
    })
}

if (lengthInput) {
    lengthInput.addEventListener('input', (e) => {
    let value = e.target.value

    if (value > 64) value = 64
    if (value < 4) value = 4

    lengthSlider.value = value

    localStorage.setItem('passwordLength', value)

    updateSliderFill(value)
    })
}

if (lengthSlider) {
    updateSliderFill(lengthSlider.value)
}

// Input lock 
if (lengthInput) {
    lengthInput.addEventListener('blur', () => {
    let value = (lengthInput.value)

    if (value < 4) {
        value = 4
    }
    
    if (isNaN(value)) {
        value = 4
    }

    if (value > 64) {
        value = 64
    }

    lengthInput.value = value
    lengthSlider.value = value
    updateSliderFill(value)

    localStorage.setItem('passwordLength', value)
    })
}


// Checkboxes
const uppercaseLabel = document.getElementById('uppercase')
const lowercaseLabel = document.getElementById('lowercase')
const numbersLabel = document.getElementById('numbers')
const symbolsLabel = document.getElementById('symbols')

if (uppercaseLabel) {
    uppercaseLabel.addEventListener('change', () => {
    const checked = uppercaseLabel.checked

    localStorage.setItem('uppercaseCheck', checked)
    })
}

if (lowercaseLabel) {
    lowercaseLabel.addEventListener('change', () => {
    const checked = lowercaseLabel.checked

    localStorage.setItem('lowercaseCheck', checked)
    })
}

if (numbersLabel) {
    numbersLabel.addEventListener('change', () => {
    const checked = numbersLabel.checked

    localStorage.setItem('numbersCheck', checked)
    })
}

if (symbolsLabel) {
    symbolsLabel.addEventListener('change', () => {
    const checked = symbolsLabel.checked

    localStorage.setItem('symbolsCheck', checked)
    })
}

let uppercaseLabelCheck = localStorage.getItem('uppercaseCheck')
if (uppercaseLabel) {
    uppercaseLabel.checked = (uppercaseLabelCheck !== 'false')
}

let lowercaseLabelCheck = localStorage.getItem('lowercaseCheck')
if (uppercaseLabel) {
    lowercaseLabel.checked = (lowercaseLabelCheck !== 'false')
}

let numbersLabelCheck = localStorage.getItem('numbersCheck')
if (uppercaseLabel) {
    numbersLabel.checked = (numbersLabelCheck !== 'false')
}

let symbolsLabelCheck = localStorage.getItem('symbolsCheck')
if (uppercaseLabel) {
    symbolsLabel.checked = (symbolsLabelCheck !== 'false')
}


// Generate password
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz"
const numberChars = "0123456789"
const symbolsChars = "!@#$%^&*()_+"

const customInput = document.getElementById('custom-symbols')
const generateBut = document.getElementById('generate-but')
const passwordOutput = document.getElementById('password-output')

const history = JSON.parse(localStorage.getItem('historyArray')) || []

function generatingPassword() {
    const customCheck = customInput.value.length

    if (customCheck > lengthSlider.value) {
        customInput.classList.add('error')
        setTimeout(() => {
            customInput.classList.remove('error')
        }, 2000)
        return
    }

    const totalLength = lengthInput.value - customCheck

    let allowedChars = ""

    if (uppercaseLabel.checked === true) {
        allowedChars += uppercaseChars
    }

    if (lowercaseLabel.checked === true) {
        allowedChars += lowercaseChars
    }

    if (numbersLabel.checked === true) {
        allowedChars += numberChars
    }
    
    if (symbolsLabel.checked === true) {
        allowedChars += symbolsChars
    }

    if (uppercaseLabel.checked === false && 
        lowercaseLabel.checked === false &&
        numbersLabel.checked === false &&
        symbolsLabel.checked === false) {
            generateBut.classList.add('error')
            setTimeout(() => {
                generateBut.classList.remove('error')
            }, 2000)
        return
    }

    let password = ""

    for (let i = 0; i < totalLength; i++) {
        let randomChar = Math.floor(Math.random() * allowedChars.length)
        password += allowedChars[randomChar]
    }

    let insertPosition = Math.floor(Math.random() * (password.length + 1))

    let finalPassword = password.slice(0, insertPosition) + customInput.value + password.slice(insertPosition)

    if (finalPassword.length < 18) {
        passwordOutput.style.fontSize = '1.8rem'
    }
    if (finalPassword.length > 18 && finalPassword.length < 23) {
        passwordOutput.style.fontSize = '1.4rem'
    }
    if (finalPassword.length > 23 && finalPassword.length < 28) {
        passwordOutput.style.fontSize = '1.1rem'
    }
    if (finalPassword.length > 28 && finalPassword.length < 35) {
        passwordOutput.style.fontSize = '0.85rem'
    }
    if (finalPassword.length > 35 && finalPassword.length < 41) {
        passwordOutput.style.fontSize = '0.7rem'
    }
    if (finalPassword.length > 41 && finalPassword.length < 46) {
        passwordOutput.style.fontSize = '0.6rem'
    }
    if (finalPassword.length > 46 && finalPassword.length < 54) {
        passwordOutput.style.fontSize = '0.5rem'
    }
    if (finalPassword.length > 54 && finalPassword.length < 65) {
        passwordOutput.style.fontSize = '0.38rem'
    }

    passwordOutput.value = finalPassword

    const now = new Date()
    const currentDate = now.toLocaleDateString()
    const currentTime = now.toLocaleTimeString().slice(0, 5)

    const historyItem = {
    password: finalPassword,
    date: currentDate,
    time: currentTime
    }

    history.unshift(historyItem)

    if (history.length > 5) {
        history.pop()
    }

    localStorage.setItem('historyArray', JSON.stringify(history))

    historyRender()
}

// Animations generate
if (generateBut) {
    generateBut.addEventListener('click', () => {
    const copyDiv = document.querySelector('.copy')
    generatingPassword()
    if (generateBut.classList.contains('error') || customInput.classList.contains('error')) return
    
    generateBut.classList.add('move')

    generateBut.addEventListener('transitionend', (event) => {
        if (event.propertyName !== 'transform') return;

        generateBut.classList.add('hide')
        copyDiv.classList.add('show')
    })
    
    })
}

const regenerateBut = document.querySelector('.but-regenerate')

if (regenerateBut) {
    regenerateBut.addEventListener('click', () => {
    const regenerateImg = document.querySelector('.regenerate-img')
    generatingPassword()
    if (generateBut.classList.contains('error') || customInput.classList.contains('error')) {
        passwordOutput.classList.add('error')
        setTimeout(() => {
            passwordOutput.classList.remove('error')
        }, 2000)
        return
    }
    passwordOutput.classList.add('anim-text-refresh')
    regenerateImg.classList.add('anim-rotate')

    regenerateImg.addEventListener('animationend', () => {
        regenerateImg.classList.remove('anim-rotate')
        passwordOutput.classList.remove('anim-text-refresh')
    }, {once: true})
    })
}

const copyMessage = document.querySelector('.copy-message')
const copyBut = document.querySelector('.but-copy')

if (copyBut) {
    copyBut.addEventListener('click', () => {
    const copyImg = document.querySelector('.copy-img')
    copyImg.classList.add('anim-bounce')

    const password = passwordOutput.value

    navigator.clipboard.writeText(password)
        .then(() => {
            copyMessage.classList.add('slide-anim')
        })

    copyImg.addEventListener('animationend', () => {
        copyImg.classList.remove('anim-bounce')
        setTimeout(() => {
            copyMessage.classList.remove('slide-anim')
        }, 1000)
    }, {once: true})
    })
}


if (customInput) {
    customInput.addEventListener('input', (e) => {
    const customText = e.target.value

    localStorage.setItem('customText', customText)
    })
}

let customInputText = localStorage.getItem('customText')

if (customInput) {
    if (customInput.value !== null) {
    customInput.value = customInputText
    }
}


// History
function getFontSize(length) {
    if (length < 18) return '1.4rem'
    if (length >= 18 && length < 23) return '1rem'
    if (length >= 23 && length < 28) return '0.9rem'
    if (length >= 28 && length < 35) return '0.8rem'
    if (length >= 35 && length < 41) return '0.7rem'
    if (length >= 41 && length < 46) return '0.6rem'
    if (length >= 46 && length < 54) return '0.5rem'
    if (length >= 54) return '0.4rem'
}

function historyRender() {
    if (historyList) {
        historyList.innerHTML = ''
    }

    const historyArray = JSON.parse(localStorage.getItem('historyArray')) || []
    historyArray.forEach(item => {
        const dynamicFontSize = getFontSize(item.password.length)
        const textMessage = langArr['history_message'][currentLang]

        const html = `
            <div class="history-item">
                <div class="time">
                    <span class="text">${item.date}</span>
                    <span class="text">${item.time}</span>
                </div>
                <div class="pass-label">
                    <input class="history-pass" readonly value="${item.password}" style="font-size: ${dynamicFontSize}">
                    <button class="copy-btn" data-pass="${item.password}">
                        <img src="./assets/copy_but.png" class="copy-img-history">
                    </button>
                    <p class="copy-message-history">${textMessage}</p>
                </div>
            </div>
        `
    
    if (historyList) {
        historyList.innerHTML += html
    }
    })
}

historyRender()

// Translation
const translatingTexts = document.querySelectorAll('[data-lang]')

translatingTexts.forEach(element => {
    const dataAtribute = element.dataset.lang
    const translation = langArr[dataAtribute][currentLang]

    if (element.tagName === 'INPUT') {
        element.placeholder = translation
    } else {
        element.textContent = translation
    }
})

const langButtons = document.querySelectorAll('.text-lang')

langButtons.forEach(but => {
    but.addEventListener('click', () => {
        const langId = but.dataset.key

        localStorage.setItem('language', langId)
        location.reload()
    })
})

langButtons.forEach(but => {
    if (but.dataset.key === currentLang) {
        but.classList.add('active')
    } else {
        but.classList.remove('active')
    }
})