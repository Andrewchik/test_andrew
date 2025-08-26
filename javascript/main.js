document.addEventListener('DOMContentLoaded', () => {
    const startQuizBtn = document.querySelector('.quiz-start-btn');
    const heroSection = document.querySelector('.hero-section');
    const quizContainer = document.querySelector('.quiz-container');
    const questionButtons = document.querySelectorAll('.option-btn');
    const form = document.getElementById("contact-form");

    // Початково quiz-container прихований
    quizContainer.classList.add('hidden');

    // Запуск квізу
    startQuizBtn.addEventListener('click', () => {
        heroSection.classList.add('hidden');      // ховаємо header
        quizContainer.classList.remove('hidden'); // показуємо контейнер

        const q1 = document.getElementById('q1');
        q1.classList.remove('hidden');  // знімаємо hidden
        q1.classList.add('active');     // показуємо перше питання
    });

    // Перехід між питаннями
    questionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const currentQuestion = button.closest('.quiz-question');
            currentQuestion.classList.remove('active');
            currentQuestion.classList.add('hidden');

            const nextQuestionId = button.getAttribute('data-next-question');
            const nextQuestion = document.getElementById(nextQuestionId);

            if (nextQuestion) {
                nextQuestion.classList.remove('hidden');
                nextQuestion.classList.add('active');
            }
        });
    });

    // ====== Обробка форми ======
    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const firstName = document.getElementById("firstName");
            const lastName = document.getElementById("lastName");
            const email = document.getElementById("email");
            const phone = document.getElementById("phone");

            let isValid = true;

            // Очистка попередніх помилок
            document.querySelectorAll(".error-message").forEach(span => {
                span.textContent = "";
                span.style.display = "none";
            });
            document.querySelectorAll("input").forEach(input => input.classList.remove("error"));

            // Валідація firstName
            if (firstName.value.trim().length < 2) {
                showError(firstName, "First name must be at least 2 characters.");
                isValid = false;
            }

            // Валідація lastName
            if (lastName.value.trim().length < 2) {
                showError(lastName, "Last name must be at least 2 characters.");
                isValid = false;
            }

            // Валідація email
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                showError(email, "Please enter a valid email.");
                isValid = false;
            }

            // Валідація phone
            const digits = phone.value.replace(/\D/g, "");
            if (digits.length < 10) {
                showError(phone, "Please enter a valid phone number (at least 10 digits).");
                isValid = false;
            }

            if (!isValid) return;

            // Відправка якщо все ок
            const formData = new FormData(form);
            try {
                const response = await fetch("thanks.php", {
                    method: "POST",
                    body: formData
                });

                if (response.ok) {
                    window.location.href = "thanks.php";
                } else {
                    alert("Error submitting form. Please try again.");
                }
            } catch (err) {
                console.error("Fetch error:", err);
                alert("Network error. Try again later.");
            }
        });
    }

    // Функція показу помилок
    function showError(input, message) {
        const errorSpan = document.getElementById(input.id + "-error");
        input.classList.add("error");
        errorSpan.textContent = message;
        errorSpan.style.display = "block";
    }


    // Функція валідації телефону
    function validatePhone(phone) {
        const digits = phone.replace(/\D/g, ""); // прибираємо все крім цифр
        return digits.length >= 10; // мінімум 10 цифр
    }
});
