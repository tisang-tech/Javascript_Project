document.addEventListener('DOMContentLoaded', () => {
    const questions = document.querySelectorAll('.faq-question');

    questions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;



            // Toggle the current item
            faqItem.classList.toggle('active');
        });
    });
});