document.addEventListener("DOMContentLoaded", () => {
    saveBrowserInfo();
    showBrowserInfo();
    loadComments();
    setupTheme();
    setupModal();
});

function saveBrowserInfo() {
    const info = {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        cookieEnabled: navigator.cookieEnabled,
        online: navigator.onLine
    };

    localStorage.setItem("browserInfo", JSON.stringify(info));
}

function showBrowserInfo() {
    const browserInfoBlock = document.getElementById("browser-info");
    const data = JSON.parse(localStorage.getItem("browserInfo"));

    if (!data) return;

    browserInfoBlock.innerHTML = `
        <strong>Інформація про браузер та ОС:</strong><br>
        User Agent: ${data.userAgent}<br>
        Платформа: ${data.platform}<br>
        Мова: ${data.language}<br>
        Cookies увімкнено: ${data.cookieEnabled}<br>
        Онлайн: ${data.online}
    `;
}

async function loadComments() {
    const container = document.getElementById("comments-container");

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1/comments");
        const comments = await response.json();

        container.innerHTML = "";

        comments.forEach(comment => {
            const commentEl = document.createElement("div");
            commentEl.classList.add("comment");
            commentEl.innerHTML = `
                <h4>${comment.name}</h4>
                <small>${comment.email}</small>
                <p>${comment.body}</p>
            `;
            container.appendChild(commentEl);
        });
    } catch (error) {
        container.innerHTML = "<p>Не вдалося завантажити коментарі.</p>";
        console.error("Помилка завантаження коментарів:", error);
    }
}

function setupTheme() {
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
        document.body.classList.toggle("dark-theme", savedTheme === "dark");
        themeToggle.checked = savedTheme === "dark";
    } else {
        const hour = new Date().getHours();
        const isDay = hour >= 7 && hour < 21;
        document.body.classList.toggle("dark-theme", !isDay);
        themeToggle.checked = !isDay;
    }

    themeToggle.addEventListener("change", () => {
        if (themeToggle.checked) {
            document.body.classList.add("dark-theme");
            localStorage.setItem("theme", "dark");
        } else {
            document.body.classList.remove("dark-theme");
            localStorage.setItem("theme", "light");
        }
    });
}

function setupModal() {
    const modal = document.getElementById("feedbackModal");
    const closeBtn = document.getElementById("closeModal");

    setTimeout(() => {
        modal.style.display = "block";
    }, 15000);

    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });
}