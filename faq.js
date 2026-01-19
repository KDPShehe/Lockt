const questions = document.querySelectorAll('.question')

questions.forEach(questionHeader => {
    questionHeader.addEventListener('click', () => {
        const item = questionHeader.closest('.question-item')
        const answer = item.querySelector('.answer')

        item.classList.toggle('show')
        if (item.classList.contains('show')) {
            answer.style.maxHeight = answer.scrollHeight + 'px'
        } else {
            answer.style.maxHeight = null
        }
    })
})