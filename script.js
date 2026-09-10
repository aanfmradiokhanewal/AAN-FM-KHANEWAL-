document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       AAN FM 91.60 KHANEWAL
       LIVE CLOCK + DATE + HIJRI + DESI + FPC + EVENTS
    ===================================================== */


    /* =====================================================
       HIJRI MONTHS
    ===================================================== */

    const hijriMonths = [
        "محرم",
        "صفر",
        "ربیع الاول",
        "ربیع الثانی",
        "جمادی الاول",
        "جمادی الثانی",
        "رجب",
        "شعبان",
        "رمضان",
        "شوال",
        "ذوالقعدہ",
        "ذوالحجہ"
    ];


    /* =====================================================
       GREGORIAN → JULIAN DAY
    ===================================================== */

    function gregorianToJulianDay(year, month, day) {

        const a = Math.floor((14 - month) / 12);
        const y = year + 4800 - a;
        const m = month + 12 * a - 3;

        return (
            day +
            Math.floor((153 * m + 2) / 5) +
            365 * y +
            Math.floor(y / 4) -
            Math.floor(y / 100) +
            Math.floor(y / 400) -
            32045
        );
    }


    /* =====================================================
       JULIAN DAY → ISLAMIC CIVIL DATE
    ===================================================== */

    function julianDayToIslamic(jd) {

        let l = jd - 1948440 + 10632;

        const n = Math.floor((l - 1) / 10631);

        l = l - 10631 * n + 354;

        const j =
            Math.floor((10985 - l) / 5316) *
            Math.floor((50 * l) / 17719) +
            Math.floor(l / 5670) *
            Math.floor((43 * l) / 15238);

        l =
            l -
            Math.floor((30 - j) / 15) *
            Math.floor((17719 * j) / 50) -
            Math.floor(j / 16) *
            Math.floor((15238 * j) / 43) +
            29;

        const month =
            Math.floor((24 * l) / 709);

        const day =
            l -
            Math.floor((709 * month) / 24);

        const year =
            30 * n + j - 30;

        return {
            day: day,
            month: month,
            year: year
        };
    }


    /* =====================================================
       GET HIJRI DATE
    ===================================================== */

    function getHijriDate(date) {

        const jd =
            gregorianToJulianDay(
                date.getFullYear(),
                date.getMonth() + 1,
                date.getDate()
            );

        const hijri =
            julianDayToIslamic(jd);

        const monthName =
            hijriMonths[hijri.month - 1] || "";

        return (
            hijri.day +
            " " +
            monthName +
            " " +
            hijri.year +
            " ہجری"
        );
    }


    /* =====================================================
       DESI / BIKRAMI MONTHS
    ===================================================== */

    const desiMonths = [
        "Chet",
        "Vaisakh",
        "Jeth",
        "Harh",
        "Sawan",
        "Bhadon",
        "Assu",
        "Kattak",
        "Magghar",
        "Poh",
        "Magh",
        "Phagan"
    ];


    /* =====================================================
       DESI DATE
    ===================================================== */

    function getDesiDate(date) {

        const year = date.getFullYear();
        const month = date.getMonth();
        const day = date.getDate();

        let desiMonthIndex;
        let desiDay;
        let desiYear;

        if (month === 0) {

            if (day >= 13) {

                desiMonthIndex = 10;
                desiDay = day - 12;
                desiYear = year - 1468;

            } else {

                return getDesiDate(
                    new Date(year, month, 0)
                );
            }

        } else if (month === 1) {

            if (day >= 12) {

                desiMonthIndex = 11;
                desiDay = day - 11;
                desiYear = year - 1468;

            } else {

                return getDesiDate(
                    new Date(year, month, 0)
                );
            }

        } else if (month === 2) {

            if (day >= 14) {

                desiMonthIndex = 0;
                desiDay = day - 13;
                desiYear = year - 1468;

            } else {

                return getDesiDate(
                    new Date(year, month, 0)
                );
            }

        } else if (month === 3) {

            if (day >= 14) {

                desiMonthIndex = 1;
                desiDay = day - 13;
                desiYear = year - 1468;

            } else {

                return getDesiDate(
                    new Date(year, month, 0)
                );
            }

        } else if (month === 4) {

            if (day >= 15) {

                desiMonthIndex = 2;
                desiDay = day - 14;
                desiYear = year - 1468;

            } else {

                return getDesiDate(
                    new Date(year, month, 0)
                );
            }

        } else if (month === 5) {

            if (day >= 15) {

                desiMonthIndex = 3;
                desiDay = day - 14;
                desiYear = year - 1468;

            } else {

                return getDesiDate(
                    new Date(year, month, 0)
                );
            }

        } else if (month === 6) {

            if (day >= 16) {

                desiMonthIndex = 4;
                desiDay = day - 15;
                desiYear = year - 1468;

            } else {

                return getDesiDate(
                    new Date(year, month, 0)
                );
            }

        } else if (month === 7) {

            if (day >= 16) {

                desiMonthIndex = 5;
                desiDay = day - 15;
                desiYear = year - 1468;

            } else {

                desiMonthIndex = 4;
                desiDay = day + 16;
                desiYear = year - 1468;
            }

        } else if (month === 8) {

            if (day >= 15) {

                desiMonthIndex = 6;
                desiDay = day - 14;
                desiYear = year - 1468;

            } else {

                desiMonthIndex = 5;
                desiDay = day + 16;
                desiYear = year - 1468;
            }

        } else if (month === 9) {

            if (day >= 15) {

                desiMonthIndex = 7;
                desiDay = day - 14;
                desiYear = year - 1468;

            } else {

                desiMonthIndex = 6;
                desiDay = day + 16;
                desiYear = year - 1468;
            }

        } else if (month === 10) {

            if (day >= 14) {

                desiMonthIndex = 8;
                desiDay = day - 13;
                desiYear = year - 1468;

            } else {

                desiMonthIndex = 7;
                desiDay = day + 17;
                desiYear = year - 1468;
            }

        } else {

            if (day >= 14) {

                desiMonthIndex = 9;
                desiDay = day - 13;
                desiYear = year - 1468;

            } else {

                desiMonthIndex = 8;
                desiDay = day + 16;
                desiYear = year - 1468;
            }
        }

        return {
            day: desiDay,
            month: desiMonths[desiMonthIndex],
            year: desiYear
        };
    }


    /* =====================================================
       LIVE CLOCK
    ===================================================== */

    function updateTime() {

        const now = new Date();

        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        let displayHour = hours % 12;

        if (displayHour === 0) {
            displayHour = 12;
        }

        const ampm =
            hours >= 12 ? "PM" : "AM";

        const timeString =
            String(displayHour).padStart(2, "0") +
            ":" +
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0") +
            " " +
            ampm;

        const digitalClock =
            document.getElementById("digitalClock");

        if (digitalClock) {
            digitalClock.textContent = timeString;
        }


        /* ANALOG CLOCK */

        const hourHand =
            document.getElementById("hourHand");

        const minuteHand =
            document.getElementById("minuteHand");

        const secondHand =
            document.getElementById("secondHand");

        const secondDegree =
            seconds * 6;

        const minuteDegree =
            minutes * 6 +
            seconds * 0.1;

        const hourDegree =
            (hours % 12) * 30 +
            minutes * 0.5;

        if (secondHand) {
            secondHand.style.transform =
                `rotate(${secondDegree}deg)`;
        }

        if (minuteHand) {
            minuteHand.style.transform =
                `rotate(${minuteDegree}deg)`;
        }

        if (hourHand) {
            hourHand.style.transform =
                `rotate(${hourDegree}deg)`;
        }


        /* ENGLISH DATE */

        const englishElement =
            document.getElementById("englishDate");

        if (englishElement) {

            englishElement.textContent =
                "📅 " +
                now.toLocaleDateString(
                    "en-PK",
                    {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    }
                );
        }


        /* HIJRI DATE */

        const islamicElement =
            document.getElementById("islamicDate");

        if (islamicElement) {

            islamicElement.textContent =
                "🌙 " +
                getHijriDate(now);
        }


        /* DESI DATE */

        const desiElement =
            document.getElementById("desiDate");

        if (desiElement) {

            const desi =
                getDesiDate(now);

            desiElement.textContent =
                "🌾 " +
                desi.day +
                " " +
                desi.month +
                " " +
                desi.year +
                " Bikrami";
        }
    }


    updateTime();

    setInterval(
        updateTime,
        1000
    );


    /* =====================================================
       FINAL FPC PROGRAM SCHEDULE
       0 = SUNDAY
       1 = MONDAY
       2 = TUESDAY
       3 = WEDNESDAY
       4 = THURSDAY
       5 = FRIDAY
       6 = SATURDAY
    ===================================================== */

    const fpcSchedule = {

        /* SUNDAY */

        0: [
            ["06:00 AM – 09:00 AM", "RJ Kashi Baloch — Morning Mix Mela"],
            ["09:00 AM – 10:00 AM", "Back To Back"],
            ["10:00 AM – 12:00 PM", "RJ Ghulam Nabi — Halla Gulla"],
            ["12:00 PM – 02:00 PM", "Back To Back"],
            ["02:00 PM – 04:00 PM", "RJ Maher Akmal Sial — Maher Diyan Gallan"],
            ["04:00 PM – 06:00 PM", "RJ Hussain Raaz — Lashkary"],
            ["06:00 PM – 08:00 PM", "RJ Maher Hafeez — Mehfil Sajna Di"],
            ["08:00 PM – 10:00 PM", "RJ Munawar Shehzad — Happy Life"],
            ["10:00 PM – 12:00 AM", "RJ Tahir Warsi — Shabe-Ghazal"]
        ],


        /* MONDAY */

        1: [
            ["06:00 AM – 09:00 AM", "RJ Shafqat Bukhari — Morning With Bukhari"],
            ["09:00 AM – 10:00 AM", "Back To Back"],
            ["10:00 AM – 12:00 PM", "Back To Back"],
            ["12:00 PM – 02:00 PM", "RJ Maher Akmal Sial — Maher Di Baithak"],
            ["02:00 PM – 04:00 PM", "Back To Back"],
            ["04:00 PM – 06:00 PM", "RJ Wasim Sajjad — Zindagi Kay Rang"],
            ["06:00 PM – 08:00 PM", "RJ Maher Hafeez — Mehfil Sajna Di"],
            ["08:00 PM – 10:00 PM", "RJ Shafqat Bukhari — Oye Hoye"],
            ["10:00 PM – 12:00 AM", "RJ Nazi Naaz — Love Beats With"]
        ],


        /* TUESDAY */

        2: [
            ["06:00 AM – 09:00 AM", "RJ Shafqat Bukhari — Morning With Bukhari"],
            ["09:00 AM – 10:00 AM", "Back To Back"],
            ["10:00 AM – 12:00 PM", "Back To Back"],
            ["12:00 PM – 02:00 PM", "RJ Munawar Shehzad — Apki Pasand"],
            ["02:00 PM – 04:00 PM", "Back To Back"],
            ["04:00 PM – 06:00 PM", "RJ Khasta Gull — Gull Di Mehfil"],
            ["06:00 PM – 08:00 PM", "Back To Back"],
            ["08:00 PM – 10:00 PM", "RJ Shafqat Bukhari — Oye Hoye"],
            ["10:00 PM – 12:00 AM", "RJ Saif ur Rehman Hashmi — Shabistan"]
        ],


        /* WEDNESDAY */

        3: [
            ["06:00 AM – 09:00 AM", "RJ Shafqat Bukhari — Morning With Bukhari"],
            ["09:00 AM – 10:00 AM", "Back To Back"],
            ["10:00 AM – 12:00 PM", "Back To Back"],
            ["12:00 PM – 02:00 PM", "RJ Ghulam Nabi — Halla Gulla"],
            ["02:00 PM – 04:00 PM", "Back To Back"],
            ["04:00 PM – 06:00 PM", "Back To Back"],
            ["06:00 PM – 08:00 PM", "RJ Maher Hafeez — Mehfil Sajna Di"],
            ["08:00 PM – 10:00 PM", "RJ Latif Khan Qalandrani — Sukh Sanehry"],
            ["10:00 PM – 12:00 AM", "RJ Shafqat Bukhari — Raat Baat Karti Hai"]
        ],


        /* THURSDAY */

        4: [
            ["06:00 AM – 09:00 AM", "RJ Shafqat Bukhari — Morning With Bukhari"],
            ["09:00 AM – 10:00 AM", "Back To Back"],
            ["10:00 AM – 12:00 PM", "RJ Maher Akmal Sial — Maher Diyan Gallan"],
            ["12:00 PM – 02:00 PM", "RJ Munawar Shehzad — Ap Ki Farmaish"],
            ["02:00 PM – 04:00 PM", "Back To Back"],
            ["04:00 PM – 06:00 PM", "RJ Abdul Razaq Zahid — Ravi Dy Rang"],
            ["06:00 PM – 08:00 PM", "RJ Ghulam Nabi"],
            ["08:00 PM – 10:00 PM", "RJ Bilal Shaheen — Pattan Chana Da"],
            ["10:00 PM – 12:00 AM", "RJ Shafqat Bukhari — Raat Baat Karti Hai"]
        ],


        /* FRIDAY */

        5: [
            ["06:00 AM – 09:00 AM", "RJ Shafqat Bukhari — Morning With Bukhari"],
            ["09:00 AM – 10:00 AM", "Back To Back"],
            ["10:00 AM – 12:00 PM", "Back To Back"],
            ["12:00 PM – 02:00 PM", "Back To Back"],
            ["02:00 PM – 04:00 PM", "Back To Back"],
            ["04:00 PM – 06:00 PM", "RJ Abdul Razaq Zahid — Ravi Dy Rang"],
            ["06:00 PM – 08:00 PM", "RJ Hussain Raaz — Batin Mulaqatin"],
            ["08:00 PM – 10:00 PM", "RJ Latif Khan Qalandrani — Wasaib De Rang"],
            ["10:00 PM – 12:00 AM", "RJ Khalid Mirza — Chalo Humjan Hojain"]
        ],


        /* SATURDAY */

        6: [
            ["06:00 AM – 09:00 AM", "RJ Kashi Baloch — Morning Mix Mela"],
            ["09:00 AM – 10:00 AM", "Back To Back"],
            ["10:00 AM – 12:00 PM", "RJ Ghulam Nabi — Halla Gulla"],
            ["12:00 PM – 02:00 PM", "Back To Back"],
            ["02:00 PM – 04:00 PM", "RJ Muskan Khan — Pothwar Ne Rang"],
            ["04:00 PM – 06:00 PM", "RJ Tabbasum — Punjab Dy Rang"],
            ["06:00 PM – 08:00 PM", "RJ Maher Akmal Sial — Aap Aur Hum"],
            ["08:00 PM – 10:00 PM", "RJ Munawar Shehzad — Happy Life"],
            ["10:00 PM – 12:00 AM", "Back To Back"]
        ]

    };


    /* =====================================================
       FPC CALENDAR
    ===================================================== */

    let todayDate = new Date();

    let calendarDate =
        new Date(
            todayDate.getFullYear(),
            todayDate.getMonth(),
            1
        );

    let selectedDate =
        new Date(todayDate);


    const calendarDays =
        document.getElementById("calendarDays");

    const calendarMonth =
        document.getElementById("calendarMonth");

    const calendarToday =
        document.getElementById("calendarToday");

    const calendarEnglish =
        document.getElementById("calendarEnglish");

    const calendarHijri =
        document.getElementById("calendarHijri");

    const calendarDesi =
        document.getElementById("calendarDesi");

    const dailyProgramList =
        document.getElementById("dailyProgramList");

    const selectedDayTitle =
        document.getElementById("selectedDayTitle");

    const prevMonth =
        document.getElementById("prevMonth");

    const nextMonth =
        document.getElementById("nextMonth");


    function updateCalendarDates(date) {

        const english =
            date.toLocaleDateString(
                "en-PK",
                {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                }
            );

        const hijri =
            getHijriDate(date);

        const desi =
            getDesiDate(date);


        if (calendarEnglish) {

            calendarEnglish.textContent =
                "📅 " + english;
        }


        if (calendarHijri) {

            calendarHijri.textContent =
                "🌙 " + hijri;
        }


        if (calendarDesi) {

            calendarDesi.textContent =
                "🌾 " +
                desi.day +
                " " +
                desi.month +
                " " +
                desi.year +
                " Bikrami";
        }


        if (calendarToday) {

            calendarToday.textContent =
                "📻 FPC Program Schedule";
        }
    }


    function renderFPCalendar() {

        if (!calendarDays) {
            return;
        }

        const year =
            calendarDate.getFullYear();

        const month =
            calendarDate.getMonth();


        if (calendarMonth) {

            calendarMonth.textContent =
                calendarDate.toLocaleDateString(
                    "en-PK",
                    {
                        month: "long",
                        year: "numeric"
                    }
                );
        }


        calendarDays.innerHTML = "";


        const firstDay =
            new Date(
                year,
                month,
                1
            ).getDay();


        const daysInMonth =
            new Date(
                year,
                month + 1,
                0
            ).getDate();


        for (
            let i = 0;
            i < firstDay;
            i++
        ) {

            const empty =
                document.createElement("div");

            empty.className =
                "calendar-day empty";

            calendarDays.appendChild(
                empty
            );
        }


        for (
            let day = 1;
            day <= daysInMonth;
            day++
        ) {

            const dayElement =
                document.createElement("div");

            dayElement.className =
                "calendar-day";

            dayElement.textContent =
                day;


            const thisDate =
                new Date(
                    year,
                    month,
                    day
                );


            const today =
                new Date();


            if (
                day === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear()
            ) {

                dayElement.classList.add(
                    "today"
                );
            }


            if (
                day === selectedDate.getDate() &&
                month === selectedDate.getMonth() &&
                year === selectedDate.getFullYear()
            ) {

                dayElement.classList.add(
                    "selected"
                );
            }


            dayElement.addEventListener(
                "click",
                function () {

                    selectedDate =
                        new Date(thisDate);

                    renderFPCalendar();

                    showDailyPrograms(
                        selectedDate
                    );
                }
            );


            calendarDays.appendChild(
                dayElement
            );
        }


        updateCalendarDates(
            selectedDate
        );
    }


    function showDailyPrograms(date) {

        if (!dailyProgramList) {
            return;
        }


        const day =
            date.getDay();


        const dayName =
            date.toLocaleDateString(
                "en-PK",
                {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                }
            );


        if (selectedDayTitle) {

            selectedDayTitle.textContent =
                "📻 " +
                dayName +
                " — Today's Programs";
        }


        dailyProgramList.innerHTML = "";


        const programs =
            fpcSchedule[day] || [];


        programs.forEach(
            function (program) {

                const row =
                    document.createElement("div");

                row.className =
                    "program-row";


                const time =
                    document.createElement("div");

                time.className =
                    "program-time";

                time.textContent =
                    program[0];


                const name =
                    document.createElement("div");

                name.className =
                    "program-name";

                name.textContent =
                    program[1];


                row.appendChild(time);

                row.appendChild(name);

                dailyProgramList.appendChild(
                    row
                );
            }
        );
    }


    /* =====================================================
       PREVIOUS MONTH
    ===================================================== */

    if (prevMonth) {

        prevMonth.addEventListener(
            "click",
            function () {

                calendarDate =
                    new Date(
                        calendarDate.getFullYear(),
                        calendarDate.getMonth() - 1,
                        1
                    );

                selectedDate =
                    new Date(calendarDate);

                renderFPCalendar();

                showDailyPrograms(
                    selectedDate
                );
            }
        );
    }


    /* =====================================================
       NEXT MONTH
    ===================================================== */

    if (nextMonth) {

        nextMonth.addEventListener(
            "click",
            function () {

                calendarDate =
                    new Date(
                        calendarDate.getFullYear(),
                        calendarDate.getMonth() + 1,
                        1
                    );

                selectedDate =
                    new Date(calendarDate);

                renderFPCalendar();

                showDailyPrograms(
                    selectedDate
                );
            }
        );
    }


    renderFPCalendar();

    showDailyPrograms(
        selectedDate
    );


    /* =====================================================
       MAIN WEBSITE SLIDER
    ===================================================== */

    const slides =
        document.querySelectorAll(".slide");

    const dots =
        document.querySelectorAll(".dot");

    let currentSlide = 0;


    function showMainSlide(index) {

        if (!slides.length) {
            return;
        }


        slides.forEach(
            function (slide) {

                slide.classList.remove(
                    "active"
                );
            }
        );


        dots.forEach(
            function (dot) {

                dot.classList.remove(
                    "active-dot"
                );
            }
        );


        if (slides[index]) {

            slides[index].classList.add(
                "active"
            );
        }


        if (dots[index]) {

            dots[index].classList.add(
                "active-dot"
            );
        }
    }


    showMainSlide(
        currentSlide
    );


    if (slides.length > 1) {

        setInterval(
            function () {

                currentSlide++;

                if (
                    currentSlide >= slides.length
                ) {

                    currentSlide = 0;
                }

                showMainSlide(
                    currentSlide
                );

            },
            5000
        );
    }


    dots.forEach(
        function (dot, index) {

            dot.addEventListener(
                "click",
                function () {

                    currentSlide =
                        index;

                    showMainSlide(
                        currentSlide
                    );
                }
            );
        }
    );


    /* =====================================================
       BACK TO TOP
    ===================================================== */

    const topButton =
        document.getElementById("topBtn");


    if (topButton) {

        window.addEventListener(
            "scroll",
            function () {

                if (window.scrollY > 400) {

                    topButton.style.display =
                        "block";

                } else {

                    topButton.style.display =
                        "none";
                }
            }
        );


        topButton.addEventListener(
            "click",
            function () {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }
        );
    }


    /* =====================================================
       LOADER
    ===================================================== */

    const loader =
        document.getElementById("loader");


    if (loader) {

        setTimeout(
            function () {

                loader.style.opacity =
                    "0";

                loader.style.transition =
                    "opacity 0.5s ease";


                setTimeout(
                    function () {

                        loader.style.display =
                            "none";

                    },
                    500
                );

            },
            1500
        );
    }


    /* =====================================================
       UPCOMING EVENTS — PAKISTAN
    ===================================================== */

    const upcomingEventCard =
        document.getElementById(
            "upcomingEventCard"
        );

    const upcomingEventIcon =
        document.getElementById(
            "upcomingEventIcon"
        );

    const upcomingEventCategory =
        document.getElementById(
            "upcomingEventCategory"
        );

    const upcomingEventTitle =
        document.getElementById(
            "upcomingEventTitle"
        );

    const upcomingEventDescription =
        document.getElementById(
            "upcomingEventDescription"
        );

    const upcomingEventDate =
        document.getElementById(
            "upcomingEventDate"
        );

    const upcomingEventCountdown =
        document.getElementById(
            "upcomingEventCountdown"
        );

    const upcomingEventsList =
        document.getElementById(
            "upcomingEventsList"
        );


    /* =====================================================
       FIXED PAKISTAN EVENTS
    ===================================================== */

    const pakistanEvents = [

        {
            month: 0,
            day: 1,
            title: "New Year's Day",
            description: "نئے سال کے آغاز کے موقع پر نیک تمنائیں۔",
            category: "NATIONAL DAY",
            icon: "🎉"
        },

        {
            month: 1,
            day: 5,
            title: "Kashmir Solidarity Day",
            description: "یومِ یکجہتی کشمیر — کشمیری عوام کے ساتھ اظہارِ یکجہتی۔",
            category: "PAKISTAN",
            icon: "🇵🇰"
        },

        {
            month: 2,
            day: 23,
            title: "Pakistan Day",
            description: "یومِ پاکستان — قراردادِ لاہور اور قومی اتحاد کی یاد۔",
            category: "NATIONAL DAY",
            icon: "🇵🇰"
        },

        {
            month: 4,
            day: 1,
            title: "Labour Day",
            description: "یومِ مزدور — محنت کش طبقے کو خراجِ تحسین۔",
            category: "NATIONAL DAY",
            icon: "👷"
        },

        {
            month: 4,
            day: 28,
            title: "Youm-e-Takbeer",
            description: "یومِ تکبیر — پاکستان کے ایٹمی دفاع کی تاریخی کامیابی۔",
            category: "PAKISTAN",
            icon: "🇵🇰"
        },

        {
            month: 7,
            day: 14,
            title: "Independence Day",
            description: "جشنِ آزادی — پاکستان کی آزادی کا قومی دن۔",
            category: "NATIONAL DAY",
            icon: "🇵🇰"
        },

        {
            month: 10,
            day: 9,
            title: "Allama Iqbal Day",
            description: "علامہ محمد اقبال کو خراجِ عقیدت۔",
            category: "NATIONAL DAY",
            icon: "📚"
        },

        {
            month: 11,
            day: 25,
            title: "Quaid-e-Azam Day",
            description: "قائداعظم محمد علی جناح کی سالگرہ اور قومی دن۔",
            category: "NATIONAL DAY",
            icon: "🇵🇰"
        },

        {
            month: 11,
            day: 25,
            title: "Christmas Day",
            description: "مسیحی برادری کو کرسمس کی دلی مبارکباد۔",
            category: "SPECIAL DAY",
            icon: "🎄"
        }

    ];


    /* =====================================================
       YEAR SPECIFIC ISLAMIC EVENTS
       2026
    ===================================================== */

    const yearlyEvents = {

        2026: [

            {
                month: 2,
                day: 20,
                title: "Eid-ul-Fitr",
                description: "عید الفطر — پاکستان میں مقررہ سرکاری تاریخ کے مطابق۔",
                category: "ISLAMIC EVENT",
                icon: "🌙"
            },

            {
                month: 5,
                day: 27,
                title: "Eid-ul-Azha",
                description: "عید الاضحیٰ — پاکستان میں مقررہ سرکاری تاریخ کے مطابق۔",
                category: "ISLAMIC EVENT",
                icon: "🕌"
            },

            {
                month: 6,
                day: 26,
                title: "Ashura",
                description: "یومِ عاشورہ — 9 اور 10 محرم کی مناسبت۔",
                category: "ISLAMIC EVENT",
                icon: "🕌"
            },

            {
                month: 8,
                day: 5,
                title: "Eid Milad-un-Nabi ﷺ",
                description: "عید میلاد النبی ﷺ — جشنِ ولادتِ رسولِ اکرم ﷺ۔",
                category: "ISLAMIC EVENT",
                icon: "🌙"
            }

        ]

    };


    /* =====================================================
       GET ALL EVENTS FOR YEAR
    ===================================================== */

    function getAllEventsForYear(year) {

        const fixedEvents =
            pakistanEvents.map(
                function (event) {

                    return {
                        ...event,
                        year: year
                    };
                }
            );


        const specialEvents =
            yearlyEvents[year] || [];


        return fixedEvents.concat(
            specialEvents.map(
                function (event) {

                    return {
                        ...event,
                        year: year
                    };
                }
            )
        );
    }


    /* =====================================================
       EVENT DATE OBJECT
    ===================================================== */

    function eventDateObject(event) {

        return new Date(
            event.year,
            event.month,
            event.day,
            0,
            0,
            0
        );
    }


    /* =====================================================
       DAYS DIFFERENCE
    ===================================================== */

    function daysBetween(start, end) {

        const startDay =
            new Date(
                start.getFullYear(),
                start.getMonth(),
                start.getDate()
            );

        const endDay =
            new Date(
                end.getFullYear(),
                end.getMonth(),
                end.getDate()
            );


        return Math.ceil(
            (
                endDay.getTime() -
                startDay.getTime()
            ) /
            (1000 * 60 * 60 * 24)
        );
    }


    /* =====================================================
       FIND NEXT EVENT
    ===================================================== */

    function getNextEvent() {

        const now =
            new Date();

        const currentYear =
            now.getFullYear();


        let events =
            getAllEventsForYear(
                currentYear
            );


        const todayStart =
            new Date(
                currentYear,
                now.getMonth(),
                now.getDate(),
                0,
                0,
                0
            );


        let futureEvents =
            events.filter(
                function (event) {

                    return (
                        eventDateObject(event) >=
                        todayStart
                    );
                }
            );


        if (!futureEvents.length) {

            events =
                getAllEventsForYear(
                    currentYear + 1
                );

            futureEvents =
                events;
        }


        futureEvents.sort(
            function (a, b) {

                return (
                    eventDateObject(a) -
                    eventDateObject(b)
                );
            }
        );


        return futureEvents[0] || null;
    }


    /* =====================================================
       FORMAT EVENT DATE
    ===================================================== */

    function formatEventDate(event) {

        const date =
            eventDateObject(event);


        return date.toLocaleDateString(
            "en-PK",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );
    }


    /* =====================================================
       RENDER MAIN UPCOMING EVENT
    ===================================================== */

    function renderUpcomingEvent() {

        if (
            !upcomingEventCard ||
            !upcomingEventTitle
        ) {

            return;
        }


        const event =
            getNextEvent();


        if (!event) {

            upcomingEventCard.style.display =
                "none";

            return;
        }


        const now =
            new Date();

        const eventDate =
            eventDateObject(event);

        const days =
            daysBetween(
                now,
                eventDate
            );


        upcomingEventCard.style.display =
            "flex";


        if (upcomingEventIcon) {

            upcomingEventIcon.textContent =
                event.icon;
        }


        if (upcomingEventCategory) {

            upcomingEventCategory.textContent =
                event.category;
        }


        upcomingEventTitle.textContent =
            event.title;


        if (upcomingEventDescription) {

            upcomingEventDescription.textContent =
                event.description;
        }


        if (upcomingEventDate) {

            upcomingEventDate.textContent =
                "📅 " +
                formatEventDate(event);
        }


        if (upcomingEventCountdown) {

            if (days === 0) {

                upcomingEventCountdown.textContent =
                    "🎉 TODAY";

            } else if (days === 1) {

                upcomingEventCountdown.textContent =
                    "⏳ TOMORROW";

            } else {

                upcomingEventCountdown.textContent =
                    "⏳ " +
                    days +
                    " DAYS REMAINING";
            }
        }
    }


    /* =====================================================
       RENDER UPCOMING EVENTS LIST
    ===================================================== */

    function renderUpcomingEventsList() {

        if (!upcomingEventsList) {
            return;
        }


        upcomingEventsList.innerHTML = "";


        const now =
            new Date();


        const todayStart =
            new Date(
                now.getFullYear(),
                now.getMonth(),
                now.getDate(),
                0,
                0,
                0
            );


        const currentYear =
            now.getFullYear();


        let allEvents =
            [];


        allEvents =
            allEvents.concat(
                getAllEventsForYear(
                    currentYear
                )
            );


        allEvents =
            allEvents.concat(
                getAllEventsForYear(
                    currentYear + 1
                )
            );


        allEvents =
            allEvents.filter(
                function (event) {

                    return (
                        eventDateObject(event) >=
                        todayStart
                    );
                }
            );


        allEvents.sort(
            function (a, b) {

                return (
                    eventDateObject(a) -
                    eventDateObject(b)
                );
            }
        );


        allEvents =
            allEvents.slice(
                0,
                6
            );


        allEvents.forEach(
            function (event) {

                const card =
                    document.createElement(
                        "div"
                    );

                card.className =
                    "event-small-card";


                const icon =
                    document.createElement(
                        "div"
                    );

                icon.className =
                    "small-icon";

                icon.textContent =
                    event.icon;


                const info =
                    document.createElement(
                        "div"
                    );

                info.className =
                    "small-event-info";


                const category =
                    document.createElement(
                        "span"
                    );

                category.className =
                    "small-category";

                category.textContent =
                    event.category;


                const title =
                    document.createElement(
                        "h4"
                    );

                title.textContent =
                    event.title;


                const date =
                    document.createElement(
                        "p"
                    );

                date.textContent =
                    "📅 " +
                    formatEventDate(event);


                info.appendChild(
                    category
                );

                info.appendChild(
                    title
                );

                info.appendChild(
                    date
                );


                card.appendChild(
                    icon
                );

                card.appendChild(
                    info
                );


                upcomingEventsList.appendChild(
                    card
                );
            }
        );
    }


    renderUpcomingEvent();

    renderUpcomingEventsList();


    /* =====================================================
       EVENT UPDATE
    ===================================================== */

    setInterval(
        function () {

            renderUpcomingEvent();

            renderUpcomingEventsList();

        },
        60000
    );


    let lastEventDate =
        new Date().toDateString();


    setInterval(
        function () {

            const currentDate =
                new Date().toDateString();


            if (
                currentDate !==
                lastEventDate
            ) {

                lastEventDate =
                    currentDate;


                renderUpcomingEvent();

                renderUpcomingEventsList();
            }

        },
        30000
    );


    /* =====================================================
       RADIO PLAYER
       AAN FM 91.60 KHANEWAL
    ===================================================== */

    const playButton =
        document.getElementById(
            "playButton"
        );

    const volumeSlider =
        document.getElementById(
            "volumeSlider"
        );

    const playerStatus =
        document.getElementById(
            "playerStatus"
        );


    if (
        playButton &&
        volumeSlider &&
        playerStatus
    ) {

        const radioPlayer =
            new Audio();


        radioPlayer.preload =
            "none";


        radioPlayer.volume =
            Number(
                volumeSlider.value || 1
            );


        const streamURL =
            "https://uk15freenew.listen2myradio.com/live.mp3?typeportmount=s1_28857_stream_747516428";


        let isPlaying =
            false;


        playButton.addEventListener(
            "click",
            function () {

                if (!isPlaying) {

                    playerStatus.textContent =
                        "🔄 Connecting to AAN FM...";


                    radioPlayer.src =
                        streamURL;


                    radioPlayer.play()
                        .then(
                            function () {

                                isPlaying =
                                    true;

                                playButton.textContent =
                                    "⏸ Stop Live";

                                playerStatus.textContent =
                                    "🔴 LIVE — AAN FM 91.60 KHANEWAL";
                            }
                        )
                        .catch(
                            function () {

                                isPlaying =
                                    false;

                                playButton.textContent =
                                    "▶ Listen Live";

                                playerStatus.textContent =
                                    "⚠️ Stream unavailable";
                            }
                        );

                } else {

                    radioPlayer.pause();

                    radioPlayer.removeAttribute(
                        "src"
                    );

                    radioPlayer.load();


                    isPlaying =
                        false;


                    playButton.textContent =
                        "▶ Listen Live";


                    playerStatus.textContent =
                        "Ready to Play";
                }
            }
        );


        /* VOLUME */

        volumeSlider.addEventListener(
            "input",
            function () {

                radioPlayer.volume =
                    Number(
                        this.value
                    );
            }
        );


        /* PLAYING */

        radioPlayer.addEventListener(
            "playing",
            function () {

                isPlaying =
                    true;

                playButton.textContent =
                    "⏸ Stop Live";

                playerStatus.textContent =
                    "🔴 LIVE — AAN FM 91.60 KHANEWAL";
            }
        );


        /* BUFFERING */

        radioPlayer.addEventListener(
            "waiting",
            function () {

                playerStatus.textContent =
                    "⏳ Buffering...";
            }
        );


        /* STALLED */

        radioPlayer.addEventListener(
            "stalled",
            function () {

                playerStatus.textContent =
                    "🔄 Reconnecting...";
            }
        );


        /* ERROR */

        radioPlayer.addEventListener(
            "error",
            function () {

                isPlaying =
                    false;

                playButton.textContent =
                    "▶ Listen Live";

                playerStatus.textContent =
                    "⚠️ Stream temporarily unavailable";
            }
        );
    }

});


/* =====================================================
   AAN FM 91.60
   GALLERY + RJ PROFILE FUNCTIONS
===================================================== */

const rjProfiles = {

    nazi: {
        name: "RJ Nazi Naaz",
        image: "images/rj-nazi-naaz.jpg",
        programs: [
            "Love Beats With"
        ],
        bio: "RJ Nazi Naaz brings entertainment, music and engaging radio moments to the listeners of AAN FM 91.60 Khanewal."
    },


    "maher-akmal": {
        name: "RJ Maher Akmal Sial",
        image: "images/rj-maher-akmal-sial-1.jpg",
        programs: [
            "Maher Diyan Gallan",
            "Maher Di Baithak",
            "Aap Aur Hum"
        ],
        bio: "RJ Maher Akmal Sial is one of the voices featured on AAN FM 91.60 Khanewal."
    },


    latif: {
        name: "RJ Latif Khan Qalandrani",
        image: "images/rj-latif-khan-qalandrani.jpg",
        programs: [
            "Nasib Rang",
            "Sukh Sanehry",
            "Wasaib De Rang"
        ],
        bio: "RJ Latif Khan Qalandrani brings his distinctive radio style to AAN FM 91.60 Khanewal."
    },


    gn: {
        name: "RJ GN Khan",
        image: "images/rj-gn-khan.jpg",
        programs: [
            "Halla Gulla"
        ],
        bio: "RJ GN Khan is part of the AAN FM 91.60 Khanewal radio team."
    },


    muskaan: {
        name: "RJ Muskaan",
        image: "images/rj-muskaan.jpg",
        programs: [
            "Pothwar Ne Rang"
        ],
        bio: "RJ Muskaan is part of the AAN FM 91.60 Khanewal team."
    },


    abdul: {
        name: "RJ Abdul Razaq Zahid",
        image: "images/rj-abdul-razaq-zahid.jpg",
        programs: [
            "Ravi Dy Rang"
        ],
        bio: "RJ Abdul Razaq Zahid is one of the voices of AAN FM 91.60 Khanewal."
    },


    bilal: {
        name: "RJ Bilal Shaheen",
        image: "images/rj-bilal-shaheen.jpg",
        programs: [
            "Pattan Chana Da"
        ],
        bio: "RJ Bilal Shaheen is part of the AAN FM 91.60 Khanewal broadcasting team."
    },


    khasta: {
        name: "RJ Khasta Gull",
        image: "images/rj-khasta-gull.jpg",
        programs: [
            "Gull Di Mehfil"
        ],
        bio: "RJ Khasta Gull brings entertainment and radio interaction to AAN FM 91.60 Khanewal."
    },


    waseem: {
        name: "RJ Waseem Sajjad",
        image: "images/rj-waseem-sajjad.jpg",
        programs: [
            "Zindagi Kay Rang"
        ],
        bio: "RJ Waseem Sajjad is part of the AAN FM 91.60 Khanewal radio family."
    },


    hafeez: {
        name: "RJ Maher Hafeez",
        image: "images/rj-maher-hafeez.jpg",
        programs: [
            "Mehfil Sajna Di"
        ],
        bio: "RJ Maher Hafeez is one of the voices bringing music and entertainment to AAN FM 91.60 Khanewal."
    },


    tahir: {
        name: "RJ Tahir Warsi",
        image: "images/rj-tahir-warsi.jpg",
        programs: [
            "Shabe-Ghazal"
        ],
        bio: "RJ Tahir Warsi presents his distinctive radio style on AAN FM 91.60 Khanewal."
    },


    saif: {
        name: "Saif ur Rehman Hashmi",
        image: "images/rj-saif-ur-rehman-hashmi.jpg",
        programs: [
            "Shabistan"
        ],
        bio: "Saif ur Rehman Hashmi is part of the AAN FM 91.60 Khanewal broadcasting team."
    }

};


/* =====================================================
   POSTER LIGHTBOX
===================================================== */

function openPoster(src) {

    const lightbox =
        document.getElementById(
            "posterLightbox"
        );

    const preview =
        document.getElementById(
            "posterPreview"
        );


    if (
        !lightbox ||
        !preview
    ) {

        return;
    }


    preview.src =
        src;


    lightbox.style.display =
        "flex";


    document.body.style.overflow =
        "hidden";
}


function closePoster() {

    const lightbox =
        document.getElementById(
            "posterLightbox"
        );


    if (!lightbox) {
        return;
    }


    lightbox.style.display =
        "none";


    document.body.style.overflow =
        "";
}


/* =====================================================
   RJ PROFILE
===================================================== */

function showRJ(id) {

    const data =
        rjProfiles[id];


    if (!data) {
        return;
    }


    const modalImage =
        document.getElementById(
            "rjModalImage"
        );

    const modalName =
        document.getElementById(
            "rjModalName"
        );

    const modalBio =
        document.getElementById(
            "rjModalBio"
        );

    const programs =
        document.getElementById(
            "rjModalPrograms"
        );

    const modal =
        document.getElementById(
            "rjModal"
        );


    if (
        !modalImage ||
        !modalName ||
        !modalBio ||
        !programs ||
        !modal
    ) {

        return;
    }


    modalImage.src =
        data.image;


    modalName.textContent =
        data.name;


    modalBio.textContent =
        data.bio;


    programs.innerHTML =
        "";


    data.programs.forEach(
        function (program) {

            const item =
                document.createElement(
                    "div"
                );


            item.textContent =
                "🎙️ " +
                program;


            item.style.margin =
                "8px 0";


            item.style.fontWeight =
                "700";


            programs.appendChild(
                item
            );
        }
    );


    modal.style.display =
        "flex";


    document.body.style.overflow =
        "hidden";
}


function closeRJ() {

    const modal =
        document.getElementById(
            "rjModal"
        );


    if (!modal) {
        return;
    }


    modal.style.display =
        "none";


    document.body.style.overflow =
        "";
}


/* =====================================================
   ESC KEY
===================================================== */

document.addEventListener(
    "keydown",
    function (e) {

        if (e.key === "Escape") {

            closePoster();

            closeRJ();
        }
    }
);
