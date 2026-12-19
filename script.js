
const questions = [
    {
        question: "شیراز در کدام استان ایران قرار دارد؟",
        options: ["اصفهان", "فارس", "کرمان", "یزد"],
        answer: 1
    },
    {
        question: "کدام شاعر نامدار آرامگاهش در شیراز قرار دارد؟",
        options: ["فردوسی", "مولوی", "حافظ", "عطار"],
        answer: 2
    },
    {
        question: "آرامگاه سعدی به چه نامی شناخته می‌شود؟",
        options: ["سعدیه", "حافظیه", "تخت جمشید", "ارگ کریم‌خان"],
        answer: 0
    },
    {
        question: "کدام باغ تاریخی در شیراز قرار دارد؟",
        options: ["باغ فین", "باغ ارم", "باغ دولت‌آباد", "باغ شاهزاده"],
        answer: 1
    },
    {
        question: "بزرگداشت حافظ در تقویم رسمی چه روزی است؟",
        options: ["۱ اردیبهشت", "۲۰ مهر", "۱۳ فروردین", "۱۵ خرداد"],
        answer: 1
    },
    {
        question: "کدام اثر از سعدی است؟",
        options: ["شاهنامه", "مثنوی", "گلستان", "منطق‌الطیر"],
        answer: 2
    },
    {
        question: "مسجد نصیرالملک به کدام ویژگی مشهور است؟",
        options: ["شیشه‌های رنگی", "گنبد طلایی", "مناره‌های چوبی", "دیوارهای سنگی"],
        answer: 0
    },
    {
        question: "خاتم‌کاری از چه نوع هنرهایی است؟",
        options: ["موسیقی", "هنرهای دستی", "نمایش", "خوشنویسی"],
        answer: 1
    },
    {
        question: "نوروز با کدام فصل آغاز می‌شود؟",
        options: ["تابستان", "پاییز", "زمستان", "بهار"],
        answer: 3
    },
    {
        question: "شب یلدا معمولاً با کدام فعالیت ادبی همراه است؟",
        options: ["حافظ‌خوانی", "نقالی شاهنامه در مدرسه", "نوشتن سفرنامه", "خواندن روزنامه"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("quiz-question");
const optionsElement = document.getElementById("quiz-options");
const progressElement = document.getElementById("quiz-progress");
const feedbackElement = document.getElementById("quiz-feedback");
const nextButton = document.getElementById("next-question");
const resultElement = document.getElementById("quiz-result");

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    progressElement.textContent =
        `سؤال ${currentQuestion + 1} از ${questions.length}`;

    questionElement.textContent = q.question;
    const progressBar = document.getElementById("quiz-progress-bar");
progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextButton.disabled = true;

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "quiz-option";

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        optionsElement.appendChild(button);
    });

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "مشاهده نتیجه"
            : "سؤال بعدی";
}

function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];
    const buttons = optionsElement.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === q.answer) {
            button.classList.add("correct");
        } else if (index === selectedIndex) {
            button.classList.add("incorrect");
        }
    });

    if (selectedIndex === q.answer) {
        score++;
        feedbackElement.textContent = "آفرین! پاسخ درست است. 🌟";
        feedbackElement.className = "correct-feedback";
    } else {
        feedbackElement.textContent =
            `پاسخ درست: ${q.options[q.answer]}`;
        feedbackElement.className = "incorrect-feedback";
    }
document.getElementById("correct-count").textContent =
    `درست: ${score}`;

document.getElementById("wrong-count").textContent =
    `غلط: ${currentQuestion + 1 - score}`;
    nextButton.disabled = false;
}

function showResult() {
    document.getElementById("quiz-container").hidden = true;
    resultElement.hidden = false;

    const percentage = score / questions.length * 100;

    let message = "";

    if (score >= 9) {
        message = "فوق‌العاده! تو یک شیراز‌شناس واقعی هستی! 🏆";
    } else if (score >= 7) {
        message = "آفرین! اطلاعات بسیار خوبی داری. 🌟";
    } else if (score >= 5) {
        message = "خوب بود! با مرور فصل‌ها بهتر می‌شوی. 🌱";
    } else {
        message = "هنوز فرصت یادگیری داری؛ دوباره فصل‌ها را بخوان! 📚";
    }

    resultElement.innerHTML = `
        <h3>نتیجه آزمون</h3>
        <p>امتیاز تو: ${score} از ${questions.length}</p>
        <p>درصد پاسخ‌های درست: ${percentage}%</p>
        <p>${message}</p>
        <button id="restart-quiz">شروع دوباره آزمون</button>
    `;

    document.getElementById("restart-quiz").addEventListener("click", restartQuiz);
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultElement.hidden = true;
    document.getElementById("quiz-container").hidden = false;
    console.log("تعداد سؤال‌ها:", questions.length);
    console.log("دکمه نتیجه:", nextButton);
    console.log("تابع نمایش نتیجه:", showResult);
    showQuestion();
}

nextButton.addEventListener("click", () => {
    if (!answered) return;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});

showQuestion();
// Interactive Shiraz Map

const shirazMap = L.map("shiraz-map").setView(
    [29.5918, 52.5837],
    11
);

// Load OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
}).addTo(shirazMap);

// Shiraz Marker
L.marker([29.5918, 52.5837])
    .addTo(shirazMap)
    .bindPopup(`
        <h3>شهر شیراز</h3>
        <p>مرکز استان فارس و شهر شعر، ادب و باغ‌های ایرانی</p>
    `)
    .openPopup();

// Maharloo Lake Marker
L.marker([29.45, 52.75])
    .addTo(shirazMap)
    .bindPopup(`
        <h3>دریاچه مهارلو</h3>
        <p>دریاچه‌ای نمکی در جنوب‌شرقی شیراز</p>
    `);
    // Historical and Tourist Attractions of Shiraz

const touristPlaces = [

    // بناهای تاریخی و مذهبی شیراز

    {
        name: "ارگ کریم‌خان زند",
        coordinates: [29.617649, 52.544577],
        description: "دژ تاریخی دوران زندیه و از نمادهای شهر شیراز."
    },
    {
        name: "مسجد نصیرالملک",
        coordinates: [29.608604, 52.548501],
        description: "مسجدی تاریخی با کاشی‌کاری‌های رنگارنگ و شیشه‌های رنگی."
    },
    {
        name: "مسجد وکیل",
        coordinates: [29.614169, 52.545167],
        description: "از آثار برجسته معماری دوره زندیه."
    },
    {
        name: "بازار وکیل",
        coordinates: [29.614026, 52.546051],
        description: "بازاری تاریخی با معماری سنتی و حجره‌های قدیمی."
    },
    {
        name: "حمام وکیل",
        coordinates: [29.614867, 52.544947],
        description: "حمامی تاریخی از مجموعه بناهای دوره زندیه."
    },
    {
        name: "مسجد جامع عتیق",
        coordinates: [29.608141, 52.544752],
        description: "یکی از کهن‌ترین مسجدهای تاریخی شیراز."
    },
    {
        name: "شاهچراغ",
        coordinates: [29.609988, 52.542477],
        description: "آرامگاه احمد بن موسی و از زیارتگاه‌های مهم شیراز."
    },
    {
        name: "موزه پارس",
        coordinates: [29.616048, 52.544968],
        description: "موزه‌ای تاریخی در باغ نظر و عمارت کلاه‌فرنگی."
    },

    // باغ‌ها و آرامگاه‌ها

    {
        name: "باغ ارم",
        coordinates: [29.636983, 52.526297],
        description: "باغی تاریخی با عمارت زیبا و پوشش گیاهی ارزشمند."
    },
    {
        name: "حافظیه",
        coordinates: [29.6254, 52.5583],
        description: "آرامگاه حافظ، شاعر بزرگ غزل فارسی."
    },
    {
        name: "سعدیه",
        coordinates: [29.6225, 52.5831],
        description: "آرامگاه سعدی، شاعر نامدار ایرانی."
    },
    {
        name: "دروازه قرآن",
        coordinates: [29.6356, 52.5618],
        description: "بنای تاریخی شناخته‌شده در ورودی شمالی شیراز."
    },
    {
        name: "باغ جهان‌نما",
        coordinates: [29.629467, 52.557620],
        description: "یکی از باغ‌های تاریخی و شناخته‌شده شیراز."
    },
    {
        name: "باغ نارنجستان قوام",
        coordinates: [29.607596, 52.552377],
        description: "مجموعه‌ای تاریخی از دوره قاجار با تزئینات هنری."
    },
    {
        name: "باغ عفیف‌آباد",
        coordinates: [29.623867, 52.499566],
        description: "باغی تاریخی در بخش غربی شیراز."
    },

    // جاذبه‌های طبیعی اطراف شیراز

    {
        name: "دریاچه مهارلو",
        coordinates: [29.4666, 52.8000],
        description: "دریاچه‌ای نمکی در جنوب‌شرقی شیراز."
    },
    {
        name: "روستای قلات",
        coordinates: [29.81944, 52.32889],
        description: "روستایی تاریخی و کوهستانی در شمال‌غرب شیراز."
    },
    {
        name: "دشت ارژن",
        coordinates: [29.66085, 51.98429],
        description: "منطقه‌ای طبیعی با چشم‌اندازهای کوهستانی و تالابی."
    },
    {
        name: "آبشار مارگون",
        coordinates: [30.4915, 51.8942],
        description: "آبشاری دیدنی در منطقه سپیدان استان فارس."
    },
    {
        name: "تنگ براق",
        coordinates: [30.66667, 52.11667],
        description: "دره‌ای طبیعی و کوهستانی در استان فارس."
    },

    // آثار باستانی اطراف شیراز

    {
        name: "تخت جمشید",
        coordinates: [29.935, 52.89],
        description: "مجموعه باشکوه هخامنشی در نزدیکی مرودشت."
    },
    {
        name: "نقش رستم",
        coordinates: [29.9888, 52.8747],
        description: "مجموعه‌ای باستانی از آرامگاه‌ها و نقش‌برجسته‌های تاریخی."
    }
];
const touristMarkers = [];

touristPlaces.forEach(place => {
    const marker = L.marker(place.coordinates)
        .addTo(shirazMap)
        .bindPopup(`
            <h3>${place.name}</h3>
            <p>${place.description}</p>
        `);

    touristMarkers.push(marker);
});

// Show all tourist locations on the map
const allMarkers = [
    L.marker([29.5918, 52.5837]),
    L.marker([29.45, 52.75]),
    ...touristMarkers
];

const markerGroup = L.featureGroup(allMarkers);

shirazMap.fitBounds(markerGroup.getBounds(), {
    padding: [30, 30],
    maxZoom: 11
});
// Focus on a selected tourist location

function focusLocation(lat, lng, placeName) {
    shirazMap.flyTo([lat, lng], 15, {
        animate: true,
        duration: 1.5
    });

    const selectedMarker = touristMarkers.find(marker => {
        const position = marker.getLatLng();

        return (
            Math.abs(position.lat - lat) < 0.0001 &&
            Math.abs(position.lng - lng) < 0.0001
        );
    });

    if (selectedMarker) {
        setTimeout(() => {
            selectedMarker.openPopup();
        }, 1500);
    }
}

// Shiraznameh Gallery Filter

function filterGallery(category, selectedButton) {

    const galleryItems = document.querySelectorAll(".gallery-item");
    const filterButtons = document.querySelectorAll(".gallery-filter");

    filterButtons.forEach(button => {
        button.classList.remove("active");
    });

    selectedButton.classList.add("active");

    galleryItems.forEach(item => {

        if (
            category === "all" ||
            item.classList.contains(category)
        ) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });

}

