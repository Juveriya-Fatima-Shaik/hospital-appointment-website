/* =========================================================
   MEDICARE HOSPITAL - APPOINTMENT WEBSITE JAVASCRIPT
   Works with the provided index.html
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       MOBILE NAVIGATION
       ===================================================== */

    const menuBtn = document.querySelector(".menu-btn");
    const navbar = document.querySelector(".navbar");

    if (menuBtn && navbar) {
        menuBtn.addEventListener("click", () => {
            navbar.classList.toggle("mobile-active");

            if (navbar.classList.contains("mobile-active")) {
                menuBtn.textContent = "✕";
            } else {
                menuBtn.textContent = "☰";
            }
        });

        // Close mobile menu after clicking a navigation link
        navbar.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navbar.classList.remove("mobile-active");
                menuBtn.textContent = "☰";
            });
        });
    }


    /* =====================================================
       APPOINTMENT FORM
       ===================================================== */

    const appointmentForm = document.querySelector(".appointment-form");

    if (appointmentForm) {

        appointmentForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document
                .querySelector("#patient-name")
                ?.value.trim();

            const email = document
                .querySelector("#email")
                ?.value.trim();

            const phone = document
                .querySelector("#phone")
                ?.value.trim();

            const department = document
                .querySelector("#department")
                ?.value;

            const doctor = document
                .querySelector("#doctor")
                ?.value;

            const date = document
                .querySelector("#appointment-date")
                ?.value;

            const time = document
                .querySelector("#appointment-time")
                ?.value;


            /* Basic validation */
            if (!name || !email || !phone || !department || !doctor || !date || !time) {
                showNotification(
                    "Please fill in all required appointment details.",
                    "error"
                );
                return;
            }


            /* Email validation */
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                showNotification(
                    "Please enter a valid email address.",
                    "error"
                );
                return;
            }


            /* Phone validation */
            const phoneDigits = phone.replace(/\D/g, "");

            if (phoneDigits.length < 10) {
                showNotification(
                    "Please enter a valid phone number.",
                    "error"
                );
                return;
            }


            /* Date validation */
            const selectedDate = new Date(date + "T00:00:00");
            const today = new Date();

            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                showNotification(
                    "Please select today or a future appointment date.",
                    "error"
                );
                return;
            }


            /* Generate appointment ID */
            const appointmentId =
                "MED-" +
                Math.floor(100000 + Math.random() * 900000);


            /* Store appointment locally */
            const appointment = {
                id: appointmentId,
                patientName: name,
                email: email,
                phone: phone,
                department: department,
                doctor: doctor,
                date: date,
                time: time,
                createdAt: new Date().toISOString()
            };

            localStorage.setItem(
                "medicareAppointment",
                JSON.stringify(appointment)
            );


            /* Success message */
            showNotification(
                `Appointment confirmed successfully! Your appointment ID is ${appointmentId}.`,
                "success"
            );


            /* Reset form */
            appointmentForm.reset();
        });
    }


    /* =====================================================
       SET MINIMUM APPOINTMENT DATE
       ===================================================== */

    const dateInput = document.querySelector("#appointment-date");

    if (dateInput) {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        dateInput.min = `${year}-${month}-${day}`;
    }


    /* =====================================================
       DEPARTMENT → DOCTOR FILTER
       ===================================================== */

    const departmentSelect = document.querySelector("#department");
    const doctorSelect = document.querySelector("#doctor");

    if (departmentSelect && doctorSelect) {

        const doctors = {
            cardiology: [
                {
                    value: "dr-sarah",
                    name: "Dr. Sarah Williams"
                }
            ],

            neurology: [
                {
                    value: "dr-james",
                    name: "Dr. James Anderson"
                }
            ],

            orthopedics: [
                {
                    value: "dr-michael",
                    name: "Dr. Michael Brown"
                }
            ],

            pediatrics: [
                {
                    value: "dr-emily",
                    name: "Dr. Emily Johnson"
                }
            ],

            dermatology: [
                {
                    value: "dr-olivia",
                    name: "Dr. Olivia Davis"
                }
            ],

            gynecology: [
                {
                    value: "dr-olivia",
                    name: "Dr. Olivia Davis"
                }
            ],

            "general-medicine": [
                {
                    value: "dr-sarah",
                    name: "Dr. Sarah Williams"
                },
                {
                    value: "dr-james",
                    name: "Dr. James Anderson"
                }
            ]
        };


        departmentSelect.addEventListener("change", () => {

            const selectedDepartment = departmentSelect.value;

            doctorSelect.innerHTML =
                '<option value="">Select Doctor</option>';

            if (!selectedDepartment) {
                return;
            }

            const availableDoctors =
                doctors[selectedDepartment] || [];

            availableDoctors.forEach(doctor => {

                const option =
                    document.createElement("option");

                option.value = doctor.value;
                option.textContent = doctor.name;

                doctorSelect.appendChild(option);
            });
        });
    }


    /* =====================================================
       SMOOTH SCROLLING
       ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    /* =====================================================
       HEADER SCROLL EFFECT
       ===================================================== */

    const header = document.querySelector(".header");

    if (header) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 30) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }

        });
    }


    /* =====================================================
       REVEAL SECTIONS ON SCROLL
       ===================================================== */

    const revealElements = document.querySelectorAll(
        ".service-card, .doctor-card, .contact-card, .about-card, .appointment-form"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });
    }


    /* =====================================================
       NOTIFICATION SYSTEM
       ===================================================== */

    function showNotification(message, type = "success") {

        const existingNotification =
            document.querySelector(".notification");

        if (existingNotification) {
            existingNotification.remove();
        }


        const notification =
            document.createElement("div");

        notification.className =
            `notification ${type}`;

        notification.innerHTML = `
            <div class="notification-icon">
                ${type === "success" ? "✓" : "!"}
            </div>

            <div class="notification-content">
                <strong>
                    ${type === "success" ? "Success" : "Attention"}
                </strong>

                <p>${message}</p>
            </div>

            <button class="notification-close" aria-label="Close">
                ×
            </button>
        `;


        document.body.appendChild(notification);


        /* Close button */
        const closeButton =
            notification.querySelector(".notification-close");

        closeButton.addEventListener("click", () => {
            removeNotification(notification);
        });


        /* Animate in */
        setTimeout(() => {
            notification.classList.add("show");
        }, 50);


        /* Automatically remove */
        setTimeout(() => {

            if (document.body.contains(notification)) {
                removeNotification(notification);
            }

        }, 6000);
    }


    function removeNotification(notification) {

        notification.classList.remove("show");

        setTimeout(() => {

            if (notification.parentNode) {
                notification.remove();
            }

        }, 300);
    }


    /* =====================================================
       ADD JAVASCRIPT-BASED NOTIFICATION STYLES
       ===================================================== */

    const notificationStyles =
        document.createElement("style");

    notificationStyles.textContent = `

        .notification {
            position: fixed;
            top: 95px;
            right: 25px;
            z-index: 9999;

            width: min(420px, calc(100% - 30px));

            display: flex;
            align-items: flex-start;
            gap: 13px;

            padding: 17px;

            background: #ffffff;
            border: 1px solid #d9e8ed;
            border-radius: 16px;

            box-shadow: 0 20px 50px rgba(16, 42, 67, 0.18);

            opacity: 0;
            transform: translateX(40px);

            transition:
                opacity 0.3s ease,
                transform 0.3s ease;
        }

        .notification.show {
            opacity: 1;
            transform: translateX(0);
        }

        .notification-icon {
            width: 38px;
            height: 38px;

            flex-shrink: 0;

            display: grid;
            place-items: center;

            color: #ffffff;
            background: #087f8c;

            border-radius: 50%;

            font-size: 1.1rem;
            font-weight: 800;
        }

        .notification.error .notification-icon {
            background: #e05252;
        }

        .notification-content {
            flex: 1;
        }

        .notification-content strong {
            display: block;
            margin-bottom: 2px;

            color: #102a43;
            font-size: 0.92rem;
        }

        .notification-content p {
            margin: 0;

            color: #486581;
            font-size: 0.78rem;
            line-height: 1.5;
        }

        .notification-close {
            border: 0;
            background: transparent;

            color: #829ab1;

            font-size: 1.35rem;
            line-height: 1;

            cursor: pointer;
        }

        .notification-close:hover {
            color: #102a43;
        }

        .navbar.mobile-active {
            display: flex;
            position: absolute;
            top: 78px;
            left: 0;
            right: 0;

            flex-direction: column;
            align-items: stretch;
            gap: 0;

            padding: 15px 5%;

            background: #ffffff;
            border-bottom: 1px solid #d9e8ed;

            box-shadow: 0 15px 30px rgba(16, 42, 67, 0.1);
        }

        .navbar.mobile-active a {
            padding: 13px 5px;
        }

        .header.scrolled {
            box-shadow: 0 8px 30px rgba(16, 42, 67, 0.1);
        }

        .service-card,
        .doctor-card,
        .contact-card,
        .about-card,
        .appointment-form {
            opacity: 0;
            transform: translateY(25px);
            transition:
                opacity 0.6s ease,
                transform 0.6s ease;
        }

        .service-card.visible,
        .doctor-card.visible,
        .contact-card.visible,
        .about-card.visible,
        .appointment-form.visible {
            opacity: 1;
            transform: translateY(0);
        }

        @media (max-width: 850px) {

            .navbar.mobile-active {
                top: 70px;
            }

        }

        @media (max-width: 600px) {

            .notification {
                top: 80px;
                right: 15px;
            }

        }
    `;

    document.head.appendChild(notificationStyles);


    /* =====================================================
       LOAD SAVED APPOINTMENT
       ===================================================== */

    const savedAppointment =
        localStorage.getItem("medicareAppointment");

    if (savedAppointment) {

        try {

            const appointment =
                JSON.parse(savedAppointment);

            console.log(
                "Saved MediCare appointment:",
                appointment
            );

        } catch (error) {

            console.error(
                "Unable to read saved appointment.",
                error
            );

        }
    }

});