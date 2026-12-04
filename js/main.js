
/* =========================================
   SWEET SIXTEEN ALEXANDRA
   FUNCIONES PRINCIPALES
========================================= */

const welcome = document.getElementById("bienvenida");

const invitation = document.getElementById("invitation");

const openButton = document.getElementById("openInvitation");

const backButton = document.getElementById("backWelcome");

const music = document.getElementById("backgroundMusic");

const musicToggle = document.getElementById("musicToggle");

const stars = document.getElementById("stars");

const welcomeVideo = document.getElementById("welcomeVideo");

const mainCover = document.getElementById("portada");

const coverStars = document.getElementById("coverStars");

const transition = document.getElementById("cinematicTransition");

const transitionParticles = document.getElementById(
    "transitionParticles"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let isTransitioning = false;


/* =========================================
   ESTRELLAS DE BIENVENIDA
========================================= */

function createStars() {

    if (!stars) return;

    stars.innerHTML = "";

    const isMobile = window.innerWidth <= 600;

    const totalStars = reducedMotion.matches

        ? 0

        : isMobile ? 25 : 40;


    for (let i = 0; i < totalStars; i++) {

        const star = document.createElement("span");

        star.className = "star";

        star.textContent = i % 5 === 0 ? "✦" : "·";

        let x;

        let y;

        let protectedArea;


        /* EVITAR ESTRELLAS ENCIMA
           DEL NOMBRE Y DEL BOTÓN */

        do {

            x = Math.random() * 98;

            y = Math.random() * 98;

            const nameArea =

                y > 34 && y < 53 &&

                x > 5 && x < 95;

            const buttonArea =

                y > 59 && y < 76 &&

                x > 12 && x < 88;

            protectedArea = nameArea || buttonArea;

        } while (protectedArea);


        star.style.left = `${x}%`;

        star.style.top = `${y}%`;

        star.style.fontSize = `${

            i % 5 === 0

                ? 8 + Math.random() * 5

                : 3 + Math.random() * 4

        }px`;

        star.style.animationDuration = `${

            3 + Math.random() * 4

        }s`;

        star.style.animationDelay = `${

            -Math.random() * 6

        }s`;

        stars.appendChild(star);

    }

}

createStars();


/* =========================================
   CONTROL DE MÚSICA
========================================= */

function hasMusic() {

    if (!music) return false;

    return Boolean(

        music.getAttribute("src") ||

        music.querySelector("source[src]")

    );

}

function updateMusicButton() {

    if (!music || !musicToggle) return;

    musicToggle.textContent = music.paused

        ? "♫"

        : "Ⅱ";

    musicToggle.setAttribute(

        "aria-label",

        music.paused

            ? "Reproducir música"

            : "Pausar música"

    );

}


/* =========================================
   PARTÍCULAS DE TRANSICIÓN
========================================= */


/* =========================================
   GENERAR PARTÍCULAS DE LA TRANSICIÓN
========================================= */

function createTransitionParticles() {

    if (!transitionParticles ||
        reducedMotion.matches) return;

    transitionParticles.replaceChildren();

    const mobile = window.innerWidth <= 600;

    const totalParticles = mobile ? 32 : 55;

    const fragment = document.createDocumentFragment();

    const maxDistance = Math.hypot(
        window.innerWidth,
        window.innerHeight
    );

    for (let i = 0; i < totalParticles; i++) {

        const particle = document.createElement("span");

        particle.className = "transition-particle";

        particle.textContent =

            i % 5 === 0 ? "✦" :

            i % 3 === 0 ? "✧" : "·";


        /* DIRECCIÓN DEL DESTELLO */

        const angle = Math.random() * Math.PI * 2;

        const distance =

            60 + Math.random() * maxDistance * .85;

        const x = Math.cos(angle) * distance;

        const y = Math.sin(angle) * distance;


        /* TRAYECTORIA */

        particle.style.setProperty(
            "--particle-x",
            `${x}px`
        );

        particle.style.setProperty(
            "--particle-y",
            `${y}px`
        );


        /* TAMAÑO */

        particle.style.fontSize =

            `${3 + Math.random() * 13}px`;


        /* COLORES */

        particle.style.color =

            i % 2 === 0

                ? "#ffffff"

                : "#f5d58c";


        /* DURACIONES INDIVIDUALES */

        particle.style.setProperty(

            "--particle-duration",

            `${1.2 + Math.random() * .7}s`
        );

        particle.style.setProperty(

            "--particle-delay",

            `${Math.random() * .3}s`
        );

        fragment.appendChild(particle);
    }

    transitionParticles.appendChild(fragment);
}


/* =========================================
   DESTELLOS QUE NACEN DEL BOTÓN
========================================= */

function createOpenButtonSparkles() {

    const container = document.getElementById(
        "openButtonSparkles"
    );

    if (!container ||
        reducedMotion.matches) return;

    container.replaceChildren();

    const mobile = window.innerWidth <= 600;

    const total = mobile ? 16 : 24;

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < total; i++) {

        const spark = document.createElement("span");

        spark.className = "open-button-particle";

        spark.textContent =

            i % 4 === 0 ? "✦" :

            i % 3 === 0 ? "✧" : "·";


        /* DISPERSIÓN RADIAL */

        const angle =

            i / total * Math.PI * 2 +

            Math.random() * .4;

        const distance =

            35 + Math.random() * 120;

        spark.style.setProperty(

            "--spark-x",

            `${Math.cos(angle) * distance}px`
        );

        spark.style.setProperty(

            "--spark-y",

            `${Math.sin(angle) * distance}px`
        );

        spark.style.setProperty(

            "--spark-rotation",

            `${Math.random() * 180 - 90}deg`
        );


        /* TAMAÑO Y COLOR */

        spark.style.fontSize =

            `${4 + Math.random() * 11}px`;

        spark.style.color =

            i % 2 === 0

                ? "#ffffff"

                : "#f5d58c";


        /* DURACIÓN */

        const duration =

            650 + Math.random() * 450;

        const delay = Math.random() * 100;

        spark.style.setProperty(

            "--spark-duration",

            `${duration}ms`
        );

        spark.style.setProperty(

            "--spark-delay",

            `${delay}ms`
        );


        /* LIMPIEZA DE PARTÍCULAS */

        spark.addEventListener(

            "animationend",

            () => spark.remove(),

            { once: true }
        );

        setTimeout(

            () => spark.remove(),

            duration + delay + 200
        );

        fragment.appendChild(spark);
    }

    container.appendChild(fragment);
}


/* =========================================
   MOSTRAR INVITACIÓN
========================================= */

function showInvitation() {

    welcome.hidden = true;

    invitation.hidden = false;

    invitation.classList.add("cinematic-enter");

    if (musicToggle) {

        musicToggle.hidden = !hasMusic();

    }

    if (welcomeVideo) {

        welcomeVideo.pause();

    }

    updateMusicButton();

    window.scrollTo(0, 0);

}


/* =========================================
   ABRIR INVITACIÓN
========================================= */


/* =========================================
   ABRIR INVITACIÓN

   EL DESPERTAR DE LAS ESTRELLAS
========================================= */

openButton.addEventListener("click", () => {

    /* EVITAR CLICS REPETIDOS */

    if (isTransitioning) return;

    isTransitioning = true;

    openButton.disabled = true;


    /* =====================================
       01. INICIAR MÚSICA ORIGINAL
    ====================================== */

    if (hasMusic()) {

        music.play().catch(() => {

            updateMusicButton();
        });
    }


    /* =====================================
       02. MOVIMIENTO REDUCIDO
    ====================================== */

    if (reducedMotion.matches || !transition) {

        showInvitation();

        revealMainCover();

        isTransitioning = false;

        return;
    }


    /* =====================================
       03. CONFIGURACIÓN DE LOS TIEMPOS
    ====================================== */

    const openingConfig = {

        buttonSparkDuration: 250,

        coverSwitchTime: 500,

        transitionDuration: 1150
    };


    /* =====================================
       04. OBTENER POSICIÓN DEL BOTÓN

       La luz nace del lugar exacto
       donde se encuentra el botón.
    ====================================== */

    const buttonRect = openButton.getBoundingClientRect();

    const originX =

        buttonRect.left + buttonRect.width / 2;

    const originY =

        buttonRect.top + buttonRect.height / 2;

    transition.style.setProperty(

        "--origin-x",

        `${originX}px`
    );

    transition.style.setProperty(

        "--origin-y",

        `${originY}px`
    );


    /* =====================================
       05. ENCENDER BOTÓN Y DESTELLOS
    ====================================== */

    openButton.classList.add("is-opening");

    createOpenButtonSparkles();


    /* BLOQUEAR DESPLAZAMIENTO TEMPORAL */

    const previousOverflow =

        document.body.style.overflow;

    document.body.style.overflow = "hidden";


    /* =====================================
       06. INICIAR TRANSICIÓN CELESTIAL
    ====================================== */

    setTimeout(() => {

        createTransitionParticles();

        transition.classList.add("active");


        /* =================================
           07. MOSTRAR LA SECCIÓN 02
        ================================== */

        setTimeout(() => {

            showInvitation();

            revealMainCover();

            openButton.classList.remove(
                "is-opening"
            );

        }, openingConfig.coverSwitchTime);


        /* =================================
           08. FINALIZAR TRANSICIÓN
        ================================== */

        setTimeout(() => {

            transition.classList.remove(
                "active"
            );

            document.body.style.overflow =

                previousOverflow;

            isTransitioning = false;


            /* ELIMINAR PARTÍCULAS */

            if (transitionParticles) {

                transitionParticles.replaceChildren();
            }

            const buttonSparkles =

                document.getElementById(
                    "openButtonSparkles"
                );

            if (buttonSparkles) {

                buttonSparkles.replaceChildren();
            }


            /* ELIMINAR CLASE DE APERTURA */

            openButton.classList.remove(
                "is-opening"
            );


            /* LIBERAR LA ANIMACIÓN GENERAL */

            invitation.classList.remove(
                "cinematic-enter"
            );

        }, openingConfig.transitionDuration);

    }, openingConfig.buttonSparkDuration);

});



/* =========================================
   REGRESAR A LA BIENVENIDA
========================================= */

if (backButton) {

    backButton.addEventListener("click", () => {

        if (isTransitioning) return;

        if (music) {

            music.pause();

        }

        invitation.hidden = true;

        invitation.classList.remove("cinematic-enter");

        if (musicToggle) {

            musicToggle.hidden = true;

        }

        welcome.hidden = false;

        openButton.disabled = false;

        if (welcomeVideo && !reducedMotion.matches) {

            welcomeVideo.currentTime = 0;

            welcomeVideo.play().catch(() => {});

        }

        window.scrollTo(0, 0);

        openButton.focus({

            preventScroll: true

        });

    });

}


/* =========================================
   CONTROL FLOTANTE DE MÚSICA
========================================= */

if (musicToggle && music) {

    musicToggle.addEventListener("click", () => {

        if (!hasMusic()) return;

        if (music.paused) {

            music.play().catch(() => {

                updateMusicButton();

            });

        } else {

            music.pause();

        }

    });

    music.addEventListener(

        "play",

        updateMusicButton

    );

    music.addEventListener(

        "pause",

        updateMusicButton

    );

}


/* =========================================
   OPTIMIZACIÓN DEL VIDEO
========================================= */

function updateVideoMotion() {

    if (!welcomeVideo) return;

    if (

        reducedMotion.matches ||

        welcome.hidden ||

        document.hidden

    ) {

        welcomeVideo.pause();

    } else {

        welcomeVideo.play().catch(() => {});

    }

}

updateVideoMotion();


/* CAMBIOS EN PREFERENCIAS DE MOVIMIENTO */

reducedMotion.addEventListener("change", () => {

    updateVideoMotion();

    createStars();

});


/* PAUSAR EL VIDEO SI EL USUARIO
   CAMBIA DE PESTAÑA */

document.addEventListener(

    "visibilitychange",

    updateVideoMotion

);


/* ACTUALIZAR ESTRELLAS AL CAMBIAR
   EL TAMAÑO DE LA PANTALLA */

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        if (!welcome.hidden) {

            createStars();

        }

    }, 200);

});


/* =========================================
   SECCIÓN 02
   ESTRELLAS DE LA PORTADA
========================================= */

function createCoverStars() {

    if (!coverStars) return;

    coverStars.innerHTML = "";

    if (reducedMotion.matches) return;

    const isMobile = window.innerWidth <= 600;

    const totalStars = isMobile ? 22 : 40;


    for (let i = 0; i < totalStars; i++) {

        const star = document.createElement("span");

        star.className = "cover-star";

        star.textContent = i % 5 === 0 ? "✦" : "·";

        let x;

        let y;

        let protectedArea;


        /* EVITAR ESTRELLAS SOBRE
           EL NOMBRE Y LA DEDICATORIA */

        do {

            x = Math.random() * 96;

            y = Math.random() * 96;

            const nameArea =

                y > 15 && y < 32 &&

                x > 4 && x < 96;

            const textArea =

                y > 33 && y < 70 &&

                x > 18 && x < 82;

            protectedArea = nameArea || textArea;

        } while (protectedArea);


        star.style.left = `${x}%`;

        star.style.top = `${y}%`;

        star.style.fontSize = `${

            i % 5 === 0

                ? 8 + Math.random() * 5

                : 3 + Math.random() * 4

        }px`;

        star.style.animationDuration = `${

            3 + Math.random() * 5

        }s`;

        star.style.animationDelay = `${

            -Math.random() * 6

        }s`;

        coverStars.appendChild(star);

    }

}


/* =========================================
   ACTIVAR ANIMACIONES DE LA PORTADA
========================================= */

function revealMainCover() {

    if (!mainCover) return;

    createCoverStars();

    mainCover.classList.add("cover-visible");

}


/* =========================================
   ACTUALIZAR ESTRELLAS CUANDO CAMBIA
   EL TAMAÑO DEL DISPOSITIVO
========================================= */

let coverResizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(coverResizeTimer);

    coverResizeTimer = setTimeout(() => {

        if (!invitation.hidden) {

            createCoverStars();

        }

    }, 200);

});


/* RESPETAR LAS PREFERENCIAS DEL USUARIO */

reducedMotion.addEventListener("change", () => {

    createCoverStars();

});


/* =========================================
   SECCIÓN 03 - DEDICATORIA
========================================= */

const dedicationSection = document.getElementById(
    "dedicatoria"
);

const dedicationStars = document.getElementById(
    "dedicationStars"
);


/* =========================================
   CREAR ESTRELLAS DECORATIVAS
========================================= */

function createDedicationStars() {

    if (!dedicationStars) return;

    dedicationStars.innerHTML = "";

    if (reducedMotion.matches) return;


    const isMobile = window.innerWidth <= 600;

    const totalStars = isMobile ? 20 : 40;


    for (let i = 0; i < totalStars; i++) {

        const star = document.createElement("span");

        star.className = "dedication-star";

        star.textContent = i % 5 === 0 ? "✦" : "·";


        /* ESTRELLAS EN DISTINTAS POSICIONES */

        star.style.left = `${Math.random() * 96}%`;

        star.style.top = `${Math.random() * 98}%`;


        /* TAMAÑOS DIFERENTES */

        star.style.fontSize = `${

            i % 5 === 0

                ? 8 + Math.random() * 6

                : 3 + Math.random() * 4

        }px`;


        /* VELOCIDADES DIFERENTES */

        star.style.animationDuration = `${

            3 + Math.random() * 5

        }s`;


        star.style.animationDelay = `${

            -Math.random() * 6

        }s`;


        dedicationStars.appendChild(star);

    }

}


/* =========================================
   DETECTAR CUANDO LA SECCIÓN ES VISIBLE
========================================= */

function initializeDedication() {

    if (!dedicationSection) return;


    /* MOSTRAR CONTENIDO SIN ANIMACIONES
       SI EL USUARIO PREFIERE MOVIMIENTO REDUCIDO */

    if (reducedMotion.matches) {

        dedicationSection.classList.add(
            "dedication-visible"
        );

        return;

    }


    /* COMPATIBILIDAD CON NAVEGADORES */

    if (!("IntersectionObserver" in window)) {

        dedicationSection.classList.add(
            "dedication-visible",
            "dedication-in-view"
        );

        createDedicationStars();

        return;

    }


    /* OBSERVADOR DE DESPLAZAMIENTO */

    const dedicationObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    dedicationSection.classList.add(
                        "dedication-in-view"
                    );


                    /* ACTIVAR ANIMACIONES UNA SOLA VEZ */

                    if (

                        !dedicationSection.classList.contains(
                            "dedication-visible"
                        )

                    ) {

                        createDedicationStars();

                        dedicationSection.classList.add(
                            "dedication-visible"
                        );

                    }

                } else {

                    /* PAUSAR EFECTOS FUERA DE PANTALLA */

                    dedicationSection.classList.remove(
                        "dedication-in-view"
                    );

                }

            });

        },

        {

            root: null,

            rootMargin: "0px 0px -70px 0px",

            threshold: 0

        }

    );


    dedicationObserver.observe(dedicationSection);

    dedicationSection.classList.add(
        "dedication-ready"
    );

}


/* =========================================
   INICIALIZAR SECCIÓN 03
========================================= */

initializeDedication();


/* =========================================
   RESPETAR PREFERENCIAS DE MOVIMIENTO
========================================= */

reducedMotion.addEventListener("change", () => {

    if (!dedicationSection) return;

    if (reducedMotion.matches) {

        dedicationSection.classList.add(
            "dedication-visible"
        );

    }

    createDedicationStars();

});


/* =========================================
   SECCIÓN 03
   CONTROL DEL VIDEO DE FONDO
========================================= */

const dedicationVideo = document.getElementById(
    "dedicationVideo"
);

let dedicationVideoInView = false;


/* CONTROLAR LA REPRODUCCIÓN */

function updateDedicationVideo() {

    if (!dedicationVideo) return;

    if (

        dedicationVideoInView &&

        !document.hidden &&

        !reducedMotion.matches

    ) {

        dedicationVideo.play().catch(() => {});

    } else {

        dedicationVideo.pause();

    }

}


/* DETECTAR VISIBILIDAD DEL VIDEO */

if (dedicationVideo && dedicationSection) {

    dedicationVideo.pause();


    if ("IntersectionObserver" in window) {

        const dedicationVideoObserver =
            new IntersectionObserver(

                (entries) => {

                    entries.forEach((entry) => {

                        dedicationVideoInView =
                            entry.isIntersecting;

                        updateDedicationVideo();

                    });

                },

                {

                    threshold: 0

                }

            );

        dedicationVideoObserver.observe(
            dedicationSection
        );

    } else {

        dedicationVideoInView = true;

        updateDedicationVideo();

    }

}


/* PAUSAR AL CAMBIAR DE PESTAÑA */

document.addEventListener(

    "visibilitychange",

    updateDedicationVideo

);


/* RESPETAR PREFERENCIAS DE MOVIMIENTO */

reducedMotion.addEventListener(

    "change",

    updateDedicationVideo

);


/* =========================================
   SECCIÓN 04 - PADRES Y PADRINOS
========================================= */

const familySection = document.getElementById(
    "familia"
);

const familyStars = document.getElementById(
    "familyStars"
);

const familyGroups = document.querySelectorAll(
    ".family-group"
);

const familyFooter = document.querySelector(
    ".family-footer"
);


/* =========================================
   CREAR ESTRELLAS DECORATIVAS
========================================= */

function createFamilyStars() {

    if (!familyStars) return;

    familyStars.innerHTML = "";

    if (reducedMotion.matches) return;

    const isMobile = window.innerWidth <= 600;

    const totalStars = isMobile ? 24 : 42;


    for (let i = 0; i < totalStars; i++) {

        const star = document.createElement("span");

        star.className = "family-star";

        star.textContent = i % 6 === 0
            ? "✦"
            : "·";


        /* CONCENTRAR ESTRELLAS EN LOS LATERALES */

        const side = Math.random() > 0.5;

        const x = side

            ? 80 + Math.random() * 18

            : Math.random() * 18;

        const y = Math.random() * 98;


        star.style.left = `${x}%`;

        star.style.top = `${y}%`;


        /* TAMAÑOS DIFERENTES */

        star.style.fontSize = `${

            i % 6 === 0

                ? 8 + Math.random() * 5

                : 3 + Math.random() * 4

        }px`;


        /* ANIMACIONES ALTERNADAS */

        star.style.animationDuration = `${

            3 + Math.random() * 5

        }s`;

        star.style.animationDelay = `${

            -Math.random() * 6

        }s`;

        familyStars.appendChild(star);

    }

}


/* =========================================
   MOSTRAR TODO SIN ANIMACIONES
========================================= */

function showFamilyImmediately() {

    if (!familySection) return;

    familySection.classList.add(
        "family-visible",
        "family-in-view"
    );

    familyGroups.forEach((group) => {

        group.classList.add(
            "family-group-visible"
        );

    });

    if (familyFooter) {

        familyFooter.classList.add(
            "family-footer-visible"
        );

    }

}


/* =========================================
   INICIALIZAR SECCIÓN 04
========================================= */

function initializeFamily() {

    if (!familySection) return;


    /* MOVIMIENTO REDUCIDO */

    if (reducedMotion.matches) {

        showFamilyImmediately();

        return;

    }


    /* COMPATIBILIDAD CON NAVEGADORES */

    if (!("IntersectionObserver" in window)) {

        showFamilyImmediately();

        createFamilyStars();

        return;

    }


    /* =====================================
       OBSERVADOR DE LA SECCIÓN COMPLETA
    ====================================== */

    const familyObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    familySection.classList.add(
                        "family-in-view"
                    );

                    if (

                        !familySection.classList.contains(
                            "family-visible"
                        )

                    ) {

                        createFamilyStars();

                        familySection.classList.add(
                            "family-visible"
                        );

                    }

                } else {

                    familySection.classList.remove(
                        "family-in-view"
                    );

                }

            });

        },

        {

            root: null,

            threshold: 0

        }

    );


    familyObserver.observe(
        familySection
    );


    /* =====================================
       OBSERVADOR DE PADRES Y PADRINOS
    ====================================== */

    const familyGroupObserver =
        new IntersectionObserver(

            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "family-group-visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {

                root: null,

                threshold: 0.15

            }

        );


    familyGroups.forEach((group) => {

        familyGroupObserver.observe(group);

    });


    /* =====================================
       OBSERVADOR DEL AGRADECIMIENTO
    ====================================== */

    if (familyFooter) {

        const familyFooterObserver =
            new IntersectionObserver(

                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "family-footer-visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },

                {

                    threshold: 0.15

                }

            );


        familyFooterObserver.observe(
            familyFooter
        );

    }


    /* PREPARAR ANIMACIONES */

    familySection.classList.add(
        "family-ready"
    );

}


/* =========================================
   EJECUTAR SECCIÓN 04
========================================= */

initializeFamily();


/* =========================================
   RESPETAR PREFERENCIAS DE MOVIMIENTO
========================================= */

reducedMotion.addEventListener("change", () => {

    if (!familySection) return;

    if (reducedMotion.matches) {

        showFamilyImmediately();

    }

    createFamilyStars();

});


/* =========================================
   ACTUALIZAR ESTRELLAS AL CAMBIAR
   EL TAMAÑO DEL DISPOSITIVO
========================================= */

let familyResizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(familyResizeTimer);

    familyResizeTimer = setTimeout(() => {

        if (

            familySection &&

            familySection.classList.contains(
                "family-in-view"
            )

        ) {

            createFamilyStars();

        }

    }, 200);

});



/* =========================================
   SWEET SIXTEEN ALEXANDRA

   SECCIÓN 05 - CUENTA REGRESIVA
   LA DANZA DEL TIEMPO ENCANTADO

   FUNCIONES PREMIUM
========================================= */

(() => {

    "use strict";


    /* =====================================
       01. ELEMENTOS PRINCIPALES
    ====================================== */

    const countdownSection = document.getElementById(
        "cuenta-regresiva"
    );

    if (!countdownSection) return;


    const countdownStars = document.getElementById(
        "countdownStars"
    );

    const enchantedCountdown = document.getElementById(
        "enchantedCountdown"
    );

    const enchantedSvg = document.getElementById(
        "enchantedCountdownSvg"
    );


    /* =====================================
       02. ELEMENTOS DEL HADA DE LUZ
    ====================================== */

    const fairy = document.getElementById(
        "enchantedFairy"
    );

    const fairyPath = document.getElementById(
        "enchantedFairyPath"
    );

    const fairyDust = document.getElementById(
        "enchantedFairyDust"
    );

    const finalStar = document.getElementById(
        "enchantedFinalStar"
    );


    /* =====================================
       03. ELEMENTOS DE LA CUENTA REGRESIVA
    ====================================== */

    const countDays = document.getElementById(
        "countDays"
    );

    const countHours = document.getElementById(
        "countHours"
    );

    const countMinutes = document.getElementById(
        "countMinutes"
    );

    const countSeconds = document.getElementById(
        "countSeconds"
    );

    const countdownStatus = document.getElementById(
        "countdownStatus"
    );

    const saveEventDate = document.getElementById(
        "saveEventDate"
    );


    /* =====================================
       04. UNIDADES QUE ENCENDERÁ EL HADA

       Cada posición corresponde al centro
       luminoso definido en el SVG.
    ====================================== */

    const enchantedUnits = [

        {

            element: document.getElementById(
                "enchantedDaysUnit"
            ),

            number: countDays,

            x: 136,

            y: 108,

            illuminated: false,

            illuminatedAt: 0

        },

        {

            element: document.getElementById(
                "enchantedHoursUnit"
            ),

            number: countHours,

            x: 237,

            y: 212,

            illuminated: false,

            illuminatedAt: 0

        },

        {

            element: document.getElementById(
                "enchantedMinutesUnit"
            ),

            number: countMinutes,

            x: 96,

            y: 294,

            illuminated: false,

            illuminatedAt: 0

        },

        {

            element: document.getElementById(
                "enchantedSecondsUnit"
            ),

            number: countSeconds,

            x: 220,

            y: 380,

            illuminated: false,

            illuminatedAt: 0

        }

    ];


    /* =====================================
       05. CONFIGURACIÓN DEL EVENTO

       Sábado 23 de enero de 2027
       5:00 p. m.
       Hora de Ciudad de México
    ====================================== */

    const celebrationDate = new Date(

        "2027-01-23T17:00:00-06:00"

    ).getTime();


    /* =====================================
       06. CONFIGURACIÓN DE LA ANIMACIÓN
    ====================================== */

    const fairyConfig = {

        /* DURACIÓN TOTAL DEL VUELO */

        duration: 5900,


        /* FRECUENCIA DEL POLVO MÁGICO */

        particleInterval: 35,


        /* CANTIDAD POR EMISIÓN */

        desktopParticles: 3,

        mobileParticles: 2,


        /* LÍMITE DE PARTÍCULAS SIMULTÁNEAS */

        maxParticles: 90,


        /* DURACIÓN DE LAS PARTÍCULAS */

        minParticleDuration: 750,

        maxParticleDuration: 1500

    };


    /* =====================================
       07. VARIABLES DE CONTROL
    ====================================== */

    let countdownInterval = null;

    let countdownResizeTimer = null;

    let fairyAnimationFrame = null;

    let fairyExitTimer = null;


    let countdownFinished = false;

    let countdownSectionInView = false;

    let enchantedInView = false;


    let enchantedStarted = false;

    let enchantedCompleted = false;

    let enchantedPrepared = false;


    let countdownStarsCreated = false;

    let countdownLastMobile = null;


    let fairyPathLength = 0;

    let fairyStops = [];


    let flightStartTime = null;

    let lastParticleEmission = 0;


    /* NAMESPACE PARA ELEMENTOS SVG */

    const SVG_NS =

        "http://www.w3.org/2000/svg";


    /* =====================================
       08. FUNCIONES AUXILIARES
    ====================================== */

    function randomBetween(min, max) {

        return min + Math.random() * (max - min);

    }


    function isMobileDevice() {

        return window.innerWidth <= 600;

    }


    function clamp(value, min, max) {

        return Math.max(

            min,

            Math.min(max, value)

        );

    }


    /* =====================================
       09. ESTRELLAS AMBIENTALES

       Las estrellas se concentran en los
       laterales para no saturar los números.
    ====================================== */

    function createCountdownStars(force = false) {

        if (!countdownStars) return;


        if (reducedMotion.matches) {

            countdownStars.replaceChildren();

            countdownStarsCreated = false;

            return;

        }


        const isMobile = isMobileDevice();


        /* EVITAR REGENERACIÓN INNECESARIA */

        if (

            countdownStarsCreated &&

            countdownLastMobile === isMobile &&

            !force

        ) {

            return;

        }


        countdownStars.replaceChildren();

        countdownLastMobile = isMobile;


        const totalStars = isMobile

            ? 26

            : 44;


        const fragment = document.createDocumentFragment();


        for (let i = 0; i < totalStars; i++) {

            const star = document.createElement("span");

            const isLargeStar = i % 7 === 0;


            star.className = "countdown-star";

            star.textContent = isLargeStar

                ? "✦"

                : "·";


            /* DISTRIBUCIÓN LATERAL */

            const rightSide = Math.random() > .5;


            const x = rightSide

                ? randomBetween(80, 98)

                : randomBetween(2, 20);


            const y = randomBetween(2, 98);


            star.style.left = `${x}%`;

            star.style.top = `${y}%`;


            /* TAMAÑO */

            const size = isLargeStar

                ? randomBetween(8, 14)

                : randomBetween(3, 7);


            star.style.fontSize = `${size}px`;


            /* VELOCIDAD */

            star.style.animationDuration =

                `${randomBetween(4, 9)}s`;


            /* DESTELLOS ALTERNADOS */

            star.style.animationDelay =

                `${-randomBetween(0, 8)}s`;


            fragment.appendChild(star);

        }


        countdownStars.appendChild(fragment);

        countdownStarsCreated = true;

    }


    /* =====================================
       10. ACTUALIZAR LOS NÚMEROS
    ====================================== */

    function animateCountdownValue(element, value) {

        if (!element) return;


        const formatted = String(value).padStart(

            2,

            "0"

        );


        /* NO ACTUALIZAR SI NO CAMBIÓ */

        if (element.textContent.trim() === formatted) {

            return;

        }


        element.textContent = formatted;


        /* ELIMINAR ANIMACIÓN ANTERIOR */

        element.classList.remove(

            "number-changed"

        );


        /* LOCALIZAR SU UNIDAD */

        const unit = enchantedUnits.find(

            item => item.number === element

        );


        /* NO ANIMAR ANTES DEL ENCENDIDO */

        if (

            !unit ||

            !unit.illuminated ||

            reducedMotion.matches ||

            document.hidden ||

            !enchantedInView

        ) {

            return;

        }


        /* RESPETAR LA ANIMACIÓN DE ENTRADA */

        const elapsedSinceIgnition =

            performance.now() - unit.illuminatedAt;


        if (elapsedSinceIgnition < 1400) {

            return;

        }


        /* REINICIAR ANIMACIÓN EN SVG */

        void element.getBoundingClientRect();


        element.classList.add(

            "number-changed"

        );

    }


    /* =====================================
       11. DETENER TEMPORIZADOR
    ====================================== */

    function stopCountdownTimer() {

        if (countdownInterval !== null) {

            clearInterval(countdownInterval);

            countdownInterval = null;

        }

    }


    /* =====================================
       12. FINALIZAR CUENTA REGRESIVA
    ====================================== */

    function finishCelebrationCountdown() {

        if (countdownFinished) return;


        countdownFinished = true;


        stopCountdownTimer();


        if (countdownStatus) {

            countdownStatus.textContent =

                "¡La noche de mis sueños ha llegado!";

        }


        const introLabel = enchantedCountdown?.querySelector(

            ".enchanted-intro-label"

        );


        if (introLabel) {

            introLabel.textContent =

                "EL GRAN DÍA HA LLEGADO";

        }


        countdownSection.classList.add(

            "countdown-completed"

        );

    }


    /* =====================================
       13. CALCULAR TIEMPO RESTANTE
    ====================================== */

    function updateCelebrationCountdown() {

        const now = Date.now();


        const distance = Math.max(

            0,

            celebrationDate - now

        );


        const totalSeconds = Math.ceil(

            distance / 1000

        );


        /* DÍAS */

        const days = Math.floor(

            totalSeconds / 86400

        );


        /* HORAS */

        const hours = Math.floor(

            (totalSeconds % 86400) / 3600

        );


        /* MINUTOS */

        const minutes = Math.floor(

            (totalSeconds % 3600) / 60

        );


        /* SEGUNDOS */

        const seconds = totalSeconds % 60;


        animateCountdownValue(

            countDays,

            days

        );


        animateCountdownValue(

            countHours,

            hours

        );


        animateCountdownValue(

            countMinutes,

            minutes

        );


        animateCountdownValue(

            countSeconds,

            seconds

        );


        /* DESCRIPCIÓN ACCESIBLE DEL CONTADOR */

        if (enchantedSvg) {

            enchantedSvg.setAttribute(

                "aria-label",

                `Tiempo restante: ${days} días, ` +

                `${hours} horas, ${minutes} minutos ` +

                `y ${seconds} segundos.`

            );

        }


        /* DETECTAR EL FINAL */

        if (distance <= 0) {

            finishCelebrationCountdown();

        }

    }


    /* =====================================
       14. INICIAR TEMPORIZADOR
    ====================================== */

    function startCountdownTimer() {

        if (

            countdownFinished ||

            countdownInterval !== null ||

            document.hidden

        ) {

            return;

        }


        updateCelebrationCountdown();


        if (countdownFinished) return;


        countdownInterval = setInterval(

            updateCelebrationCountdown,

            1000

        );

    }


    /* =====================================
       15. PREPARAR LAS PINCELADAS DORADAS

       Calculamos la longitud real de cada
       línea para dibujarla correctamente.
    ====================================== */

    function prepareEnchantedBrushes() {

        if (!enchantedSvg) return;


        const brushes = enchantedSvg.querySelectorAll(

            ".enchanted-brush"

        );


        brushes.forEach((brush) => {

            if (

                typeof brush.getTotalLength !== "function"

            ) {

                return;

            }


            try {

                const length = Math.ceil(

                    brush.getTotalLength()

                );


                brush.style.setProperty(

                    "--enchanted-path-length",

                    String(length)

                );

            } catch (error) {

                /* UTILIZAR LONGITUD DE RESPALDO */

                brush.style.setProperty(

                    "--enchanted-path-length",

                    "1200"

                );

            }

        });

    }


    /* =====================================
       16. CALCULAR POSICIONES DE ENCENDIDO

       Buscamos los puntos de la trayectoria
       más cercanos a cada centro luminoso.

       Así el encendido coincide con la
       posición real del hada.
    ====================================== */

    function calculateFairyStops() {

        if (!fairyPath) return false;


        if (

            typeof fairyPath.getTotalLength !== "function" ||

            typeof fairyPath.getPointAtLength !== "function"

        ) {

            return false;

        }


        try {

            fairyPathLength =

                fairyPath.getTotalLength();


            if (

                !Number.isFinite(fairyPathLength) ||

                fairyPathLength <= 0

            ) {

                return false;

            }


            const samples = 1200;

            let previousStop = 0;


            fairyStops = enchantedUnits.map((unit) => {

                let closestDistance = Infinity;

                let closestProgress = previousStop;


                const startSample = Math.ceil(

                    previousStop * samples

                );


                for (

                    let i = startSample;

                    i <= samples;

                    i++

                ) {

                    const progress = i / samples;


                    const point = fairyPath.getPointAtLength(

                        progress * fairyPathLength

                    );


                    const dx = point.x - unit.x;

                    const dy = point.y - unit.y;


                    const distance =

                        dx * dx + dy * dy;


                    if (distance < closestDistance) {

                        closestDistance = distance;

                        closestProgress = progress;

                    }

                }


                previousStop = closestProgress;


                return {

                    unit,

                    progress: closestProgress

                };

            });


            return true;

        } catch (error) {

            return false;

        }

    }


    /* =====================================
       17. POSICIONAR EL HADA

       No utilizamos transformaciones CSS
       para el vuelo principal.

       Su posición se controla directamente
       mediante el sistema de coordenadas SVG.
    ====================================== */

    function positionFairy(x, y) {

        if (!fairy) return;


        fairy.setAttribute(

            "transform",

            `translate(${x} ${y})`

        );

    }


    /* =====================================
       18. CREAR UNA PARTÍCULA MÁGICA
    ====================================== */

    function createFairyParticle(

        x,

        y,

        burst = false

    ) {

        if (

            !fairyDust ||

            reducedMotion.matches ||

            document.hidden

        ) {

            return;

        }


        /* CONTROLAR CANTIDAD DE PARTÍCULAS */

        if (

            fairyDust.childElementCount >=

            fairyConfig.maxParticles

        ) {

            fairyDust.firstElementChild?.remove();

        }


        const particle = document.createElementNS(

            SVG_NS,

            "circle"

        );


        const isWhite = Math.random() > .45;


        particle.setAttribute(

            "class",

            `enchanted-dust-particle ${

                isWhite

                    ? "enchanted-dust-white"

                    : "enchanted-dust-gold"

            }`

        );


        /* POSICIÓN INICIAL */

        const spread = burst ? 24 : 12;


        particle.setAttribute(

            "cx",

            String(x + randomBetween(-spread, spread))

        );


        particle.setAttribute(

            "cy",

            String(y + randomBetween(-spread, spread))

        );


        /* TAMAÑO DE LA PARTÍCULA */

        const radius = burst

            ? randomBetween(.8, 2.8)

            : randomBetween(.5, 1.8);


        particle.setAttribute(

            "r",

            String(radius)

        );


        /* DISPERSIÓN DEL POLVO MÁGICO */

        const driftX = burst

            ? randomBetween(-30, 30)

            : randomBetween(-12, 12);


        const driftY = burst

            ? randomBetween(-30, 30)

            : randomBetween(4, 20);


        particle.style.setProperty(

            "--dust-x",

            `${driftX}px`

        );


        particle.style.setProperty(

            "--dust-y",

            `${driftY}px`

        );


        /* DURACIÓN INDIVIDUAL */

        const duration = randomBetween(

            fairyConfig.minParticleDuration,

            fairyConfig.maxParticleDuration

        );


        particle.style.setProperty(

            "--dust-duration",

            `${duration}ms`

        );


        fairyDust.appendChild(particle);


        /* ELIMINAR AL TERMINAR LA ANIMACIÓN */

        particle.addEventListener(

            "animationend",

            () => particle.remove(),

            { once: true }

        );


        /* RESPALDO SI EL EVENTO NO SE DISPARA */

        setTimeout(

            () => particle.remove(),

            duration + 200

        );

    }


    /* =====================================
       19. ESTELA DEL HADA

       Genera pequeñas partículas mientras
       la luz recorre las pinceladas.
    ====================================== */

    function emitFairyTrail(x, y) {

        const total = isMobileDevice()

            ? fairyConfig.mobileParticles

            : fairyConfig.desktopParticles;


        for (let i = 0; i < total; i++) {

            createFairyParticle(

                x,

                y

            );

        }

    }


    /* =====================================
       20. DESTELLO DE POLVO MÁGICO

       Se ejecuta al encender cada número.
    ====================================== */

    function createMagicBurst(x, y) {

        const total = isMobileDevice()

            ? 10

            : 18;


        for (let i = 0; i < total; i++) {

            createFairyParticle(

                x,

                y,

                true

            );

        }

    }


    /* =====================================
       21. ENCENDER UNA UNIDAD DE TIEMPO
    ====================================== */

    function illuminateUnit(

        unit,

        withParticles = true

    ) {

        if (!unit || unit.illuminated) return;


        unit.illuminated = true;


        unit.illuminatedAt = performance.now();


        if (unit.element) {

            unit.element.classList.add(

                "is-lit"

            );

        }


        /* ACTIVAR DESTELLO Y POLVO MÁGICO */

        if (

            withParticles &&

            !reducedMotion.matches

        ) {

            createMagicBurst(

                unit.x,

                unit.y

            );

        }

    }


    /* =====================================
       22. ENCENDER ESTRELLA FINAL
    ====================================== */

    function illuminateFinalStar(

        withParticles = true

    ) {

        if (!finalStar) return;


        if (finalStar.classList.contains("is-lit")) {

            return;

        }


        finalStar.classList.add(

            "is-lit"

        );


        if (

            withParticles &&

            !reducedMotion.matches

        ) {

            createMagicBurst(

                170,

                470

            );

        }

    }


    /* =====================================
       23. LIMPIAR EL POLVO MÁGICO
    ====================================== */

    function clearFairyDust() {

        if (!fairyDust) return;


        fairyDust.replaceChildren();

    }


    /* =====================================
       24. CANCELAR CUADRO DE ANIMACIÓN
    ====================================== */

    function cancelFairyFrame() {

        if (fairyAnimationFrame !== null) {

            cancelAnimationFrame(

                fairyAnimationFrame

            );


            fairyAnimationFrame = null;

        }

    }


    /* =====================================
       25. FINALIZAR RECORRIDO DEL HADA
    ====================================== */

    function finishFairyJourney(

        instant = false

    ) {

        if (enchantedCompleted) return;


        enchantedCompleted = true;

        enchantedStarted = true;


        cancelFairyFrame();


        /* ASEGURAR QUE TODOS LOS NÚMEROS
           ESTÉN ENCENDIDOS */

        enchantedUnits.forEach((unit) => {

            illuminateUnit(

                unit,

                false

            );

        });


        /* ILUMINAR ESTRELLA INFERIOR */

        illuminateFinalStar(

            !instant

        );


        /* ACTIVAR MENSAJE ARTÍSTICO */

        enchantedCountdown?.classList.add(

            "enchanted-started",

            "enchanted-complete",

            "count-visible"

        );


        /* ACTUALIZAR LOS VALORES */

        updateCelebrationCountdown();


        /* DESPEDIDA DE LA LUZ MÁGICA */

        if (fairy) {

            fairy.classList.remove(

                "is-flying"

            );


            clearTimeout(fairyExitTimer);


            if (

                instant ||

                reducedMotion.matches ||

                document.hidden

            ) {

                fairy.classList.remove(

                    "is-leaving"

                );


                fairy.setAttribute(

                    "opacity",

                    "0"

                );


                clearFairyDust();

            } else {

                fairy.classList.add(

                    "is-leaving"

                );


                fairyExitTimer = setTimeout(() => {

                    fairy.classList.remove(

                        "is-leaving"

                    );


                    fairy.setAttribute(

                        "opacity",

                        "0"

                    );

                }, 900);

            }

        }

    }


    /* =====================================
       26. MOSTRAR CONTENIDO INMEDIATAMENTE

       Se utiliza en modo de movimiento
       reducido o cuando no es posible
       ejecutar el recorrido SVG.
    ====================================== */

    function showEnchantedImmediately() {

        enchantedCountdown?.classList.add(

            "enchanted-started",

            "count-visible"

        );


        finishFairyJourney(true);

    }


    /* =====================================
       27. ANIMACIÓN PRINCIPAL DEL HADA

       requestAnimationFrame permite un
       movimiento fluido y sincronizado.
    ====================================== */

    function animateFairyJourney(timestamp) {

        if (enchantedCompleted) return;


        if (

            reducedMotion.matches ||

            document.hidden

        ) {

            finishFairyJourney(true);

            return;

        }


        if (flightStartTime === null) {

            flightStartTime = timestamp;

        }


        /* PROGRESO ENTRE 0 Y 1 */

        const elapsed =

            timestamp - flightStartTime;


        const progress = clamp(

            elapsed / fairyConfig.duration,

            0,

            1

        );


        try {

            /* OBTENER POSICIÓN EXACTA DEL HADA */

            const point = fairyPath.getPointAtLength(

                progress * fairyPathLength

            );


            positionFairy(

                point.x,

                point.y

            );


            /* =================================
               EMITIR POLVO MÁGICO
            ================================== */

            if (

                timestamp - lastParticleEmission >=

                fairyConfig.particleInterval

            ) {

                lastParticleEmission = timestamp;


                emitFairyTrail(

                    point.x,

                    point.y

                );

            }


            /* =================================
               ENCENDIDO SINCRONIZADO

               Comprobamos si el hada ya llegó
               al centro de cada número.
            ================================== */

            fairyStops.forEach((stop) => {

                if (

                    !stop.unit.illuminated &&

                    progress >= stop.progress

                ) {

                    illuminateUnit(

                        stop.unit,

                        true

                    );

                }

            });


            /* =================================
               CONTINUAR EL VUELO
            ================================== */

            if (progress < 1) {

                fairyAnimationFrame =

                    requestAnimationFrame(

                        animateFairyJourney

                    );

            } else {

                /* FINAL DEL RECORRIDO */

                fairyAnimationFrame = null;


                finishFairyJourney();

            }

        } catch (error) {

            /* EVITAR QUE EL CONTADOR QUEDE OCULTO */

            finishFairyJourney(true);

        }

    }


    /* =====================================
       28. INICIAR EL RECORRIDO MÁGICO
    ====================================== */

    function startFairyJourney() {

        /* EJECUTAR SOLAMENTE UNA VEZ */

        if (

            enchantedStarted ||

            enchantedCompleted

        ) {

            return;

        }


        /* RESPETAR PREFERENCIAS DE ACCESIBILIDAD */

        if (reducedMotion.matches) {

            showEnchantedImmediately();

            return;

        }


        /* VALIDAR ELEMENTOS NECESARIOS */

        if (

            !enchantedCountdown ||

            !enchantedSvg ||

            !fairy ||

            !fairyPath ||

            !fairyDust ||

            !enchantedPrepared

        ) {

            showEnchantedImmediately();

            return;

        }


        /* NO INICIAR EN SEGUNDO PLANO */

        if (document.hidden) return;


        enchantedStarted = true;


        /* ACTIVAR CLASES CSS */

        enchantedCountdown.classList.add(

            "enchanted-started",

            "count-visible"

        );


        /* REINICIAR VARIABLES */

        flightStartTime = null;

        lastParticleEmission = 0;


        clearFairyDust();


        /* POSICIONAR EL HADA EN EL INICIO */

        const initialPoint =

            fairyPath.getPointAtLength(0);


        positionFairy(

            initialPoint.x,

            initialPoint.y

        );


        /* MOSTRAR HADA DE LUZ */

        fairy.classList.remove(

            "is-leaving"

        );


        fairy.classList.add(

            "is-flying"

        );


        /* INICIAR VUELO */

        fairyAnimationFrame =

            requestAnimationFrame(

                animateFairyJourney

            );

    }


    /* =====================================
       29. PREPARAR EXPERIENCIA ENCANTADA
    ====================================== */

    function prepareEnchantedCountdown() {

        if (

            !enchantedCountdown ||

            !enchantedSvg ||

            !fairy ||

            !fairyPath ||

            !fairyDust

        ) {

            return false;

        }


        /* VALIDAR LAS CUATRO UNIDADES */

        const validUnits = enchantedUnits.every(

            unit => unit.element && unit.number

        );


        if (!validUnits) {

            return false;

        }


        /* PREPARAR PINCELADAS */

        prepareEnchantedBrushes();


        /* CALCULAR TRAYECTORIA */

        if (!calculateFairyStops()) {

            return false;

        }


        enchantedPrepared = true;


        /* APAGAR LAS LUCES INICIALMENTE */

        if (!reducedMotion.matches) {

            enchantedCountdown.classList.add(

                "enchanted-ready"

            );

        }


        return true;

    }


    /* =====================================
       30. CONTROLAR VISIBILIDAD GENERAL
    ====================================== */

    function updateCountdownVisibility() {

        const isVisible =

            countdownSectionInView &&

            !document.hidden;


        countdownSection.classList.toggle(

            "countdown-in-view",

            isVisible

        );


        if (isVisible) {

            createCountdownStars();

            startCountdownTimer();

        } else {

            stopCountdownTimer();


            /* SI EL INVITADO ABANDONA LA SECCIÓN
               DURANTE EL VUELO, MOSTRAR TODOS
               LOS NÚMEROS SIN REPETIRLO. */

            if (

                enchantedStarted &&

                !enchantedCompleted

            ) {

                finishFairyJourney(true);

            }

        }

    }


    /* =====================================
       31. OBSERVADOR DE LA SECCIÓN

       Controla efectos ambientales y
       actualización de la cuenta regresiva.
    ====================================== */

    function initializeSectionObserver() {

        const sectionObserver =

            new IntersectionObserver(

                (entries) => {

                    entries.forEach((entry) => {

                        countdownSectionInView =

                            entry.isIntersecting;


                        updateCountdownVisibility();

                    });

                },

                {

                    root: null,

                    rootMargin: "0px",

                    threshold: 0

                }

            );


        sectionObserver.observe(

            countdownSection

        );

    }


    /* =====================================
       32. OBSERVADOR DEL HADA

       El vuelo comienza cuando la persona
       llega al SVG del contador.

       No se inicia desde la pintura.
    ====================================== */

    function initializeEnchantedObserver() {

        if (!enchantedSvg) return;


        const enchantedObserver =

            new IntersectionObserver(

                (entries) => {

                    entries.forEach((entry) => {

                        enchantedInView =

                            entry.isIntersecting;


                        if (!entry.isIntersecting) {

                            return;

                        }


                        /* ACTUALIZAR NÚMEROS */

                        updateCelebrationCountdown();


                        /* ESPERAR HASTA QUE SEA
                           VISIBLE PARTE DEL SVG */

                        if (

                            entry.intersectionRatio >= .12 &&

                            !enchantedStarted &&

                            !enchantedCompleted

                        ) {

                            startFairyJourney();

                        }

                    });

                },

                {

                    root: null,

                    rootMargin: "0px",

                    threshold: [0, .12]

                }

            );


        enchantedObserver.observe(

            enchantedSvg

        );

    }


    /* =====================================
       33. OBSERVADOR DE ANIMACIONES

       Encabezado, pintura y fecha aparecen
       al desplazarse por la invitación.
    ====================================== */

    function initializeRevealObserver() {

        const revealItems =

            countdownSection.querySelectorAll(

                ".count-reveal"

            );


        const revealObserver =

            new IntersectionObserver(

                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) {

                            return;

                        }


                        entry.target.classList.add(

                            "count-visible"

                        );


                        /* EJECUTAR UNA SOLA VEZ */

                        observer.unobserve(

                            entry.target

                        );

                    });

                },

                {

                    root: null,

                    rootMargin: "0px",

                    threshold: .05

                }

            );


        revealItems.forEach((item) => {

            revealObserver.observe(item);

        });


        countdownSection.classList.add(

            "countdown-ready"

        );

    }


    /* =====================================
       34. MOSTRAR TODOS LOS ELEMENTOS
    ====================================== */

    function revealCountdownImmediately() {

        const revealItems =

            countdownSection.querySelectorAll(

                ".count-reveal"

            );


        revealItems.forEach((item) => {

            item.classList.add(

                "count-visible"

            );

        });

    }


    /* =====================================
       35. INICIALIZAR TODA LA SECCIÓN 05
    ====================================== */

    function initializeCountdownSection() {

        /* MOSTRAR EL TIEMPO REAL */

        updateCelebrationCountdown();


        /* COMPATIBILIDAD CON NAVEGADORES */

        if (!("IntersectionObserver" in window)) {

            countdownSectionInView = true;

            enchantedInView = true;


            revealCountdownImmediately();

            showEnchantedImmediately();

            updateCountdownVisibility();


            return;

        }


        /* ACTIVAR OBSERVADORES */

        initializeSectionObserver();

        initializeRevealObserver();


        /* RESPETAR MOVIMIENTO REDUCIDO */

        if (reducedMotion.matches) {

            revealCountdownImmediately();

            showEnchantedImmediately();

        } else {

            const prepared =

                prepareEnchantedCountdown();


            if (!prepared) {

                showEnchantedImmediately();

            }

        }


        /* DETECTAR LLEGADA AL CONTADOR */

        initializeEnchantedObserver();

    }


    /* =====================================
       36. INICIAR SECCIÓN 05
    ====================================== */

    initializeCountdownSection();


    /* =====================================
       37. CAMBIOS DE PESTAÑA

       Evitar consumo innecesario cuando
       el navegador no está visible.
    ====================================== */

    document.addEventListener(

        "visibilitychange",

        () => {

            if (document.hidden) {

                stopCountdownTimer();


                if (

                    enchantedStarted &&

                    !enchantedCompleted

                ) {

                    finishFairyJourney(true);

                }


                clearFairyDust();

            }


            updateCountdownVisibility();


            if (!document.hidden) {

                updateCelebrationCountdown();


                if (

                    enchantedInView &&

                    !enchantedStarted &&

                    !enchantedCompleted

                ) {

                    startFairyJourney();

                }

            }

        }

    );


    /* =====================================
       38. ADAPTACIÓN A DISPOSITIVOS

       Regenerar estrellas únicamente si
       cambia entre tamaño móvil y escritorio.
    ====================================== */

    window.addEventListener(

        "resize",

        () => {

            clearTimeout(

                countdownResizeTimer

            );


            countdownResizeTimer = setTimeout(

                () => {

                    if (

                        countdownSectionInView &&

                        !document.hidden

                    ) {

                        createCountdownStars();

                    }

                },

                250

            );

        }

    );


    /* =====================================
       39. ACCESIBILIDAD

       Utilizamos la variable reducedMotion
       que ya existe en nuestro main.js.
    ====================================== */

    reducedMotion.addEventListener(

        "change",

        () => {

            if (reducedMotion.matches) {

                revealCountdownImmediately();


                if (!enchantedCompleted) {

                    showEnchantedImmediately();

                }


                clearFairyDust();


                enchantedUnits.forEach((unit) => {

                    unit.number?.classList.remove(

                        "number-changed"

                    );

                });

            }


            if (

                reducedMotion.matches ||

                countdownSectionInView

            ) {

                createCountdownStars(true);

            }


            updateCelebrationCountdown();

        }

    );


    /* =====================================
       40. AGREGAR EVENTO A GOOGLE CALENDAR
    ====================================== */

    if (saveEventDate) {

        saveEventDate.addEventListener(

            "click",

            () => {

                const calendarUrl = new URL(

                    "https://calendar.google.com/calendar/render"

                );


                calendarUrl.searchParams.set(

                    "action",

                    "TEMPLATE"

                );


                /* NOMBRE DE LA CELEBRACIÓN */

                calendarUrl.searchParams.set(

                    "text",

                    "My Sweet Sixteen - Mia Alexandra"

                );


                /* FECHA Y HORARIO */

                calendarUrl.searchParams.set(

                    "dates",

                    "20270123T230000Z/20270124T010000Z"

                );


                /* ZONA HORARIA */

                calendarUrl.searchParams.set(

                    "ctz",

                    "America/Mexico_City"

                );


                /* INFORMACIÓN DEL EVENTO */

                const eventDescription = [

                    "My Sweet Sixteen",

                    "Mia Alexandra Tamariz Cruz",

                    "",

                    "Una noche bajo las estrellas.",

                    "",

                    "Fecha: sábado 23 de enero de 2027.",

                    "",

                    "Ceremonia religiosa: 5:00 p. m.",

                    "Parroquia Divino Niño Jesús.",

                    "",

                    "Recepción: 6:30 p. m.",

                    "Castillo de Acuitlapilco.",

                    "",

                    "Código de vestimenta: formal.",

                    "El color azul está reservado para la festejada.",

                    "",

                    "¡Gracias por ser parte de esta noche especial!"

                ].join("\n");


                calendarUrl.searchParams.set(

                    "details",

                    eventDescription

                );


                /* UBICACIÓN */

                calendarUrl.searchParams.set(

                    "location",

                    "Castillo de Acuitlapilco, " +

                    "Av. Cehuan Mz 40-Lte. 24, " +

                    "Herreros, 56334 Chimalhuacán, " +

                    "Estado de México, México"

                );


                /* ABRIR CALENDARIO */

                window.open(

                    calendarUrl.toString(),

                    "_blank",

                    "noopener,noreferrer"

                );

            }

        );

    }


})();


/* =========================================
   FIN DE LA SECCIÓN 05

   LA DANZA DEL TIEMPO ENCANTADO
========================================= */



/* =========================================
   SECCIÓN 06 - CEREMONIA RELIGIOSA
   EL CIELO NOS BENDICE
========================================= */

(() => {
    "use strict";

    /* ELEMENTOS PRINCIPALES */

    const section = document.getElementById(
        "ceremonia-religiosa"
    );

    if (!section) return;

    const particles = document.getElementById(
        "ceremonyParticles"
    );

    const ceremonyWindow = document.getElementById(
        "ceremonyWindow"
    );

    const glassSvg = document.getElementById(
        "ceremonyGlassSvg"
    );

    const locationButton = document.getElementById(
        "ceremonyLocationButton"
    );

    const locationNote = document.getElementById(
        "ceremonyLocationNote"
    );

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const revealItems = section.querySelectorAll(
        ".ceremony-reveal"
    );

    /* =====================================
       CONFIGURACIÓN GENERAL
    ====================================== */

const ceremonyConfig = {
    desktopParticles: 38,
    mobileParticles: 23,
    locationUrl: "https://maps.app.goo.gl/NC75fecPbgeXcKNn9"
};

    let sectionInView = false;
    let glassAwakened = false;
    let particlesCreated = false;
    let lastMobileState = null;
    let resizeTimer = null;

    /* FUNCIONES AUXILIARES */

    const random = (min, max) =>
        min + Math.random() * (max - min);

    const isMobile = () =>
        window.innerWidth <= 600;

    /* =====================================
       01. CREAR PARTÍCULAS CELESTIALES
    ====================================== */

    function createParticles(force = false) {
        if (!particles) return;

        if (motionPreference.matches) {
            particles.replaceChildren();
            particlesCreated = false;
            return;
        }

        const mobile = isMobile();

        if (
            particlesCreated &&
            lastMobileState === mobile &&
            !force
        ) {
            return;
        }

        particles.replaceChildren();
        lastMobileState = mobile;

        const total = mobile
            ? ceremonyConfig.mobileParticles
            : ceremonyConfig.desktopParticles;

        const fragment =
            document.createDocumentFragment();

        for (let i = 0; i < total; i++) {
            const particle =
                document.createElement("span");

            const isSparkle = i % 7 === 0;
            const isGold = i % 3 === 0;

            particle.className =
                "ceremony-particle" +
                (isGold ? " is-gold" : "");

            particle.textContent =
                isSparkle ? "✧" : "·";

            // Distribución principalmente lateral.
            const side = Math.random() > .5;

            const x = side
                ? random(75, 98)
                : random(2, 25);

            particle.style.left = `${x}%`;
            particle.style.top = `${random(3, 98)}%`;

            particle.style.fontSize = `${
                isSparkle
                    ? random(8, 13)
                    : random(3, 7)
            }px`;

            particle.style.setProperty(
                "--particle-duration",
                `${random(6, 12)}s`
            );

            particle.style.setProperty(
                "--particle-drift",
                `${random(-15, 15)}px`
            );

            particle.style.setProperty(
                "--particle-opacity",
                random(.3, .85).toFixed(2)
            );

            particle.style.animationDelay =
                `${-random(0, 12)}s`;

            fragment.appendChild(particle);
        }

        particles.appendChild(fragment);
        particlesCreated = true;
    }

    /* =====================================
       02. PREPARAR ENCENDIDO DEL VITRAL
    ====================================== */

    function prepareGlass() {
        if (!glassSvg) return;

        const glassPieces = glassSvg.querySelectorAll(
            ".ceremony-glass-piece"
        );

        // Encendido desde la parte superior
        // del vitral hacia la parte inferior.

        const glassDelays = {
            1: 350,
            2: 120,
            3: 0,
            4: 400,
            5: 750,
            6: 550,
            7: 900,
            8: 1150,
            9: 1000,
            10: 1300,
            11: 1450
        };

        glassPieces.forEach((piece, index) => {
            const number = Number(piece.dataset.glass);

            const delay =
                glassDelays[number] ?? index * 130;

            piece.style.setProperty(
                "--glass-delay",
                `${delay}ms`
            );
        });

        // Calcular longitud de las pinceladas
        // para que se dibujen progresivamente.

        glassSvg.querySelectorAll(
            ".ceremony-swirl"
        ).forEach((path) => {
            try {
                const length =
                    Math.ceil(path.getTotalLength());

                path.style.setProperty(
                    "--swirl-length",
                    String(length + 1)
                );
            } catch {
                path.style.setProperty(
                    "--swirl-length",
                    "350"
                );
            }
        });
    }

    /* =====================================
       03. DESPERTAR DEL VITRAL
    ====================================== */

    function awakenGlass() {
        if (glassAwakened) return;

        glassAwakened = true;

        ceremonyWindow?.classList.add(
            "ceremony-visible"
        );

        section.classList.add(
            "ceremony-awakened"
        );
    }

    /* =====================================
       04. MOSTRAR SIN ANIMACIONES
    ====================================== */

    function showImmediately() {
        revealItems.forEach((element) => {
            element.classList.add(
                "ceremony-visible"
            );
        });

        awakenGlass();
    }

    /* =====================================
       05. CONTROL DE VISIBILIDAD
    ====================================== */

    function updateVisibility() {
        const isVisible =
            sectionInView && !document.hidden;

        section.classList.toggle(
            "ceremony-in-view",
            isVisible
        );

        if (isVisible) {
            createParticles();
        }
    }

    /* =====================================
       06. OBSERVADOR DE LA SECCIÓN
    ====================================== */

    function initializeObservers() {

        if (!("IntersectionObserver" in window)) {
            sectionInView = true;
            showImmediately();
            updateVisibility();
            return;
        }

        // Observador general de la sección.

        const sectionObserver =
            new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    sectionInView =
                        entry.isIntersecting;

                    updateVisibility();
                });
            }, {
                threshold: 0
            });

        sectionObserver.observe(section);

        // Aparición progresiva de cada bloque.

        const revealObserver =
            new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    entry.target.classList.add(
                        "ceremony-visible"
                    );

                    observer.unobserve(entry.target);
                });
            }, {
                threshold: .08
            });

        revealItems.forEach((element) => {
            revealObserver.observe(element);
        });

        // Encender el vitral solamente cuando
        // el invitado llegue hasta él.

        if (ceremonyWindow) {
            const glassObserver =
                new IntersectionObserver((entries, observer) => {
                    entries.forEach((entry) => {
                        if (
                            !entry.isIntersecting ||
                            entry.intersectionRatio < .18
                        ) return;

                        awakenGlass();

                        observer.unobserve(entry.target);
                    });
                }, {
                    threshold: [0, .18]
                });

            glassObserver.observe(ceremonyWindow);
        } else {
            awakenGlass();
        }

        section.classList.add("ceremony-ready");
    }

    /* =====================================
       07. BOTÓN DE GOOGLE MAPS
    ====================================== */

    function initializeLocation() {
        if (!locationButton) return;

        const url = ceremonyConfig.locationUrl.trim();

        // Mantener deshabilitado hasta recibir
        // la ubicación correcta de la parroquia.

        if (!url) {
            locationButton.disabled = true;

            if (locationNote) {
                locationNote.hidden = false;
            }

            return;
        }

        try {
            const parsedUrl = new URL(url);

            if (parsedUrl.protocol !== "https:") {
                throw new Error("Enlace no válido");
            }

            locationButton.disabled = false;

            locationButton.removeAttribute(
                "aria-describedby"
            );

            if (locationNote) {
                locationNote.hidden = true;
            }

            locationButton.addEventListener(
                "click",
                () => {
                    window.open(
                        parsedUrl.href,
                        "_blank",
                        "noopener,noreferrer"
                    );
                }
            );

        } catch (error) {
            locationButton.disabled = true;

            if (locationNote) {
                locationNote.hidden = false;
            }

            console.warn(
                "Revisa el enlace de la parroquia.",
                error
            );
        }
    }

    /* =====================================
       08. CAMBIOS DE PESTAÑA
    ====================================== */

    document.addEventListener(
        "visibilitychange",
        updateVisibility
    );

    /* =====================================
       09. ADAPTACIÓN A DISPOSITIVOS
    ====================================== */

    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {
            if (sectionInView && !document.hidden) {
                createParticles();
            }
        }, 250);
    });

    /* =====================================
       10. ACCESIBILIDAD
    ====================================== */

    motionPreference.addEventListener("change", () => {
        if (motionPreference.matches) {
            showImmediately();
            particles?.replaceChildren();
            particlesCreated = false;
        } else if (sectionInView) {
            createParticles(true);
        }
    });

    /* =====================================
       11. INICIALIZAR SECCIÓN 06
    ====================================== */

    prepareGlass();
    initializeLocation();
    initializeObservers();

    if (motionPreference.matches) {
        showImmediately();
    }

})();

/* FIN DE LA SECCIÓN 06 */


/* =========================================
   POLVO CELESTIAL DEL VITRAL REALISTA
========================================= */

(() => {
    "use strict";

    const section = document.getElementById(
        "ceremonia-religiosa"
    );

    const glassWindow = document.getElementById(
        "ceremonyWindow"
    );

    const glassDust = document.getElementById(
        "realisticGlassDust"
    );

    if (!section || !glassWindow || !glassDust) return;

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let particlesCreated = false;
    let lastMobileState = null;
    let resizeTimer = null;

    const random = (min, max) =>
        min + Math.random() * (max - min);

    function createGlassDust(force = false) {

        if (motionPreference.matches) {
            glassDust.replaceChildren();
            particlesCreated = false;
            return;
        }

        const mobile = window.innerWidth <= 600;

        if (
            particlesCreated &&
            lastMobileState === mobile &&
            !force
        ) return;

        glassDust.replaceChildren();

        lastMobileState = mobile;

        const total = mobile ? 18 : 30;

        const fragment =
            document.createDocumentFragment();

        for (let i = 0; i < total; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "glass-dust-particle";

            particle.textContent =
                i % 8 === 0 ? "✧" : "·";

            // Partículas alrededor del vitral,
            // evitando saturar su zona central.

            const rightSide = Math.random() > .5;

            const x = rightSide
                ? random(84, 98)
                : random(2, 16);

            particle.style.left = `${x}%`;

            particle.style.top =
                `${random(5, 95)}%`;

            particle.style.fontSize = `${
                i % 8 === 0
                    ? random(8, 12)
                    : random(3, 6)
            }px`;

            particle.style.color =
                i % 3 === 0
                    ? "#e9c77d"
                    : "#fff8df";

            particle.style.setProperty(
                "--glass-dust-duration",
                `${random(6, 11)}s`
            );

            particle.style.setProperty(
                "--glass-dust-drift",
                `${random(-12, 12)}px`
            );

            particle.style.animationDelay =
                `${-random(0, 10)}s`;

            fragment.appendChild(particle);
        }

        glassDust.appendChild(fragment);

        particlesCreated = true;
    }

    // Generar las partículas cuando el
    // invitado llegue al nuevo vitral.

    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) return;

                        createGlassDust();

                        observer.unobserve(entry.target);
                    });

                },
                { threshold: .12 }
            );

        observer.observe(glassWindow);

    } else {

        createGlassDust();

    }

    // Adaptación al tamaño de pantalla.

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            if (particlesCreated) {
                createGlassDust();
            }

        }, 250);

    });

    // Preferencias de accesibilidad.

    motionPreference.addEventListener(
        "change",
        () => {

            if (
                motionPreference.matches ||
                section.classList.contains("ceremony-awakened")
            ) {
                createGlassDust(true);
            }

        }
    );

})();

/* FIN DEL POLVO CELESTIAL */

/* CONTROL DEL VIDEO DE FONDO - SECCIÓN 06 */

(() => {
    const video = document.getElementById(
        "ceremonyBackgroundVideo"
    );

    const section = document.getElementById(
        "ceremonia-religiosa"
    );

    if (!video || !section) return;

    const motion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let visible = false;

    function updateVideo() {
        if (visible && !document.hidden && !motion.matches) {
            video.play().catch(() => {});
        } else {
            video.pause();
        }
    }

    video.pause();

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            ([entry]) => {
                visible = entry.isIntersecting;
                updateVideo();
            },
            { threshold: 0 }
        );

        observer.observe(section);
    } else {
        visible = true;
        updateVideo();
    }

    document.addEventListener(
        "visibilitychange", updateVideo
    );

    motion.addEventListener("change", updateVideo);
})();


/* =========================================
   SECCIÓN 07 - RECEPCIÓN
   EL CASTILLO BAJO LAS ESTRELLAS
========================================= */

(() => {
    "use strict";

    /* ELEMENTOS PRINCIPALES */

    const section = document.getElementById("recepcion");

    if (!section) return;

    const castleScene = document.getElementById(
        "receptionCastleScene"
    );

    const receptionStars = document.getElementById(
        "receptionStars"
    );

    const castleParticles = document.getElementById(
        "castleParticles"
    );

    const locationButton = document.getElementById(
        "receptionLocationButton"
    );

    const buttonSparkles = document.getElementById(
        "receptionButtonSparkles"
    );

    const revealItems = section.querySelectorAll(
        ".reception-reveal"
    );

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* =====================================
       CONFIGURACIÓN PERSONALIZABLE
    ====================================== */

    const receptionConfig = {
        desktopStars: 48,
        mobileStars: 28,

        desktopCastleParticles: 34,
        mobileCastleParticles: 20,

        desktopButtonSparkles: 36,
        mobileButtonSparkles: 24,

        sparkleDurationMin: 650,
        sparkleDurationMax: 1100,

        sparkleDistanceMin: 40,
        sparkleDistanceMax: 145
    };

    /* VARIABLES DE CONTROL */

    let sectionInView = false;
    let castleAwakened = false;
    let starsCreated = false;
    let particlesCreated = false;
    let lastMobileState = null;
    let resizeTimer = null;
    let buttonAnimationTimer = null;

    const random = (min, max) =>
        min + Math.random() * (max - min);

    const isMobile = () =>
        window.innerWidth <= 600;

    /* =====================================
       01. ESTRELLAS AMBIENTALES
    ====================================== */

    function createReceptionStars(force = false) {
        if (!receptionStars) return;

        if (motionPreference.matches) {
            receptionStars.replaceChildren();
            starsCreated = false;
            return;
        }

        if (starsCreated && !force) return;

        receptionStars.replaceChildren();

        const total = isMobile()
            ? receptionConfig.mobileStars
            : receptionConfig.desktopStars;

        const fragment =
            document.createDocumentFragment();

        for (let i = 0; i < total; i++) {
            const star = document.createElement("span");
            const large = i % 8 === 0;

            star.className = "reception-star";
            star.textContent = large ? "✦" : "·";

            // Concentrar estrellas en los laterales.
            const side = Math.random() > .5;

            star.style.left = `${
                side
                    ? random(78, 98)
                    : random(2, 22)
            }%`;

            star.style.top = `${random(2, 98)}%`;

            star.style.fontSize = `${
                large
                    ? random(8, 13)
                    : random(3, 6)
            }px`;

            star.style.color =
                i % 3 === 0
                    ? "#ffffff"
                    : "#fff0bd";

            star.style.setProperty(
                "--reception-star-duration",
                `${random(5, 11)}s`
            );

            star.style.animationDelay =
                `${-random(0, 10)}s`;

            fragment.appendChild(star);
        }

        receptionStars.appendChild(fragment);
        starsCreated = true;
    }

    /* =====================================
       02. POLVO MÁGICO DEL CASTILLO
    ====================================== */

    function createCastleParticles(force = false) {
        if (!castleParticles) return;

        if (motionPreference.matches) {
            castleParticles.replaceChildren();
            particlesCreated = false;
            return;
        }

        if (particlesCreated && !force) return;

        castleParticles.replaceChildren();

        const total = isMobile()
            ? receptionConfig.mobileCastleParticles
            : receptionConfig.desktopCastleParticles;

        const fragment =
            document.createDocumentFragment();

        for (let i = 0; i < total; i++) {
            const particle = document.createElement("span");

            particle.className = "castle-particle";
            particle.textContent =
                i % 8 === 0 ? "✧" : "·";

            // Partículas flotantes alrededor del castillo.

            particle.style.left =
                `${random(5, 95)}%`;

            particle.style.top =
                `${random(10, 95)}%`;

            particle.style.fontSize = `${
                i % 8 === 0
                    ? random(9, 14)
                    : random(3, 7)
            }px`;

            particle.style.color =
                i % 2 === 0
                    ? "#ffffff"
                    : "#e9c77d";

            particle.style.setProperty(
                "--castle-drift",
                `${random(-18, 18)}px`
            );

            particle.style.setProperty(
                "--castle-duration",
                `${random(6, 12)}s`
            );

            particle.style.animationDelay =
                `${-random(0, 10)}s`;

            fragment.appendChild(particle);
        }

        castleParticles.appendChild(fragment);
        particlesCreated = true;
    }

    /* =====================================
       03. APERTURA DEL CASTILLO
    ====================================== */

    function awakenCastle() {
        if (castleAwakened) return;

        castleAwakened = true;

        section.classList.add("castle-awakened");

        if (!motionPreference.matches) {
            createCastleParticles();
        }
    }

    /* =====================================
       04. MOSTRAR CONTENIDO INMEDIATAMENTE
    ====================================== */

    function showImmediately() {
        revealItems.forEach((item) => {
            item.classList.add("reception-visible");
        });

        awakenCastle();
    }

    /* =====================================
       05. VISIBILIDAD GENERAL
    ====================================== */

    function updateVisibility() {
        const visible =
            sectionInView && !document.hidden;

        section.classList.toggle(
            "reception-in-view",
            visible
        );

        if (visible) {
            createReceptionStars();

            if (castleAwakened) {
                createCastleParticles();
            }
        }
    }

    /* =====================================
       06. OBSERVADORES DE DESPLAZAMIENTO
    ====================================== */

    function initializeObservers() {

        if (!("IntersectionObserver" in window)) {
            sectionInView = true;
            showImmediately();
            updateVisibility();
            return;
        }

        /* VISIBILIDAD DE LA SECCIÓN */

        const sectionObserver =
            new IntersectionObserver(([entry]) => {

                sectionInView = entry.isIntersecting;

                updateVisibility();

            }, {
                threshold: 0
            });

        sectionObserver.observe(section);

        /* APERTURA AUTOMÁTICA DEL CASTILLO */

        if (castleScene) {
            const castleObserver =
                new IntersectionObserver(
                    (entries, observer) => {

                        entries.forEach((entry) => {

                            if (
                                !entry.isIntersecting ||
                                entry.intersectionRatio < .15
                            ) return;

                            awakenCastle();

                            observer.unobserve(entry.target);
                        });

                    },
                    {
                        threshold: [0, .15]
                    }
                );

            castleObserver.observe(castleScene);
        } else {
            awakenCastle();
        }

        /* REVELACIÓN INDIVIDUAL DE LOS MARCOS */

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) return;

                        entry.target.classList.add(
                            "reception-visible"
                        );

                        observer.unobserve(entry.target);
                    });

                },
                {
                    threshold: .1
                }
            );

        revealItems.forEach((item) => {
            revealObserver.observe(item);
        });

        section.classList.add("reception-ready");
    }

    /* =====================================
       07. DESTELLOS DEL BOTÓN
    ====================================== */

    function createButtonSparkles() {

        if (
            !buttonSparkles ||
            !locationButton ||
            motionPreference.matches
        ) return;

        // Limpiar partículas anteriores.
        buttonSparkles.replaceChildren();

        const total = isMobile()
            ? receptionConfig.mobileButtonSparkles
            : receptionConfig.desktopButtonSparkles;

        const fragment =
            document.createDocumentFragment();

        for (let i = 0; i < total; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "reception-click-spark";

            particle.textContent =
                i % 4 === 0
                    ? "✦"
                    : i % 3 === 0
                        ? "✧"
                        : "·";

            /* DIRECCIÓN DE LAS PARTÍCULAS */

            const angle =
                (i / total) * Math.PI * 2;

            const distance = random(
                receptionConfig.sparkleDistanceMin,
                receptionConfig.sparkleDistanceMax
            );

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            particle.style.setProperty(
                "--spark-x",
                `${x}px`
            );

            particle.style.setProperty(
                "--spark-y",
                `${y}px`
            );

            particle.style.setProperty(
                "--spark-rotation",
                `${random(-120, 120)}deg`
            );

            particle.style.fontSize =
                `${random(6, 19)}px`;

            particle.style.color =
                i % 2 === 0
                    ? "#ffffff"
                    : "#ffe1a0";

            const duration = random(
                receptionConfig.sparkleDurationMin,
                receptionConfig.sparkleDurationMax
            );

            particle.style.setProperty(
                "--spark-duration",
                `${duration}ms`
            );

            /* ELIMINAR PARTÍCULAS TERMINADAS */

            particle.addEventListener(
                "animationend",
                () => particle.remove(),
                { once: true }
            );

            setTimeout(
                () => particle.remove(),
                duration + 150
            );

            fragment.appendChild(particle);
        }

        buttonSparkles.appendChild(fragment);
    }

    /* =====================================
       08. ILUMINAR EL BOTÓN AL PRESIONAR
    ====================================== */

    function animateLocationButton() {

        if (
            !locationButton ||
            motionPreference.matches
        ) return;

        clearTimeout(buttonAnimationTimer);

        locationButton.classList.remove(
            "is-sparkling"
        );

        void locationButton.getBoundingClientRect();

        locationButton.classList.add(
            "is-sparkling"
        );

        createButtonSparkles();

        buttonAnimationTimer = setTimeout(() => {

            locationButton.classList.remove(
                "is-sparkling"
            );

        }, 900);
    }

    /* =====================================
       09. EVENTO DEL BOTÓN DE GOOGLE MAPS

       Se conserva el enlace nativo del HTML
       para garantizar su funcionamiento.
    ====================================== */

    if (locationButton) {

        let lastPointerAnimation = 0;

        locationButton.addEventListener(
            "pointerdown",
            (event) => {

                if (!event.isPrimary || event.button !== 0) {
                    return;
                }

                lastPointerAnimation = performance.now();

                animateLocationButton();
            }
        );

        // También funciona mediante teclado.

        locationButton.addEventListener(
            "click",
            (event) => {

                const elapsed =
                    performance.now() - lastPointerAnimation;

                if (
                    event.detail === 0 ||
                    elapsed > 500
                ) {
                    animateLocationButton();
                }

                // No cancelar la apertura del enlace.
            }
        );
    }

    /* =====================================
       10. CAMBIOS DE PESTAÑA
    ====================================== */

    document.addEventListener(
        "visibilitychange",
        () => {
            updateVisibility();

            if (document.hidden) {
                buttonSparkles?.replaceChildren();

                locationButton?.classList.remove(
                    "is-sparkling"
                );
            }
        }
    );

    /* =====================================
       11. ADAPTACIÓN A DISPOSITIVOS
    ====================================== */

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            const mobile = isMobile();

            if (mobile === lastMobileState) return;

            lastMobileState = mobile;

            starsCreated = false;
            particlesCreated = false;

            if (sectionInView && !document.hidden) {

                createReceptionStars(true);

                if (castleAwakened) {
                    createCastleParticles(true);
                }
            }

        }, 250);
    });

    /* =====================================
       12. ACCESIBILIDAD
    ====================================== */

    motionPreference.addEventListener(
        "change",
        () => {

            if (motionPreference.matches) {

                showImmediately();

                receptionStars?.replaceChildren();
                castleParticles?.replaceChildren();
                buttonSparkles?.replaceChildren();

                locationButton?.classList.remove(
                    "is-sparkling"
                );

                starsCreated = false;
                particlesCreated = false;

            } else if (sectionInView) {

                createReceptionStars(true);

                if (castleAwakened) {
                    createCastleParticles(true);
                }
            }
        }
    );

    /* =====================================
       13. INICIALIZAR SECCIÓN 07
    ====================================== */

    lastMobileState = isMobile();

    initializeObservers();

    if (motionPreference.matches) {
        showImmediately();
    }

})();

/* =========================================
   FIN DE LA SECCIÓN 07
   EL CASTILLO BAJO LAS ESTRELLAS
========================================= */



/* =========================================
   SWEET SIXTEEN ALEXANDRA
   SECCIÓN 08 - GALERÍA ARTÍSTICA
   ENTRE PINCELADAS Y SUEÑOS
========================================= */

(() => {
    "use strict";

    /* =====================================
       ELEMENTOS PRINCIPALES
    ====================================== */

    const section = document.getElementById("galeria");

    if (!section) return;

    const slider = section.querySelector("#gallerySlider");
    const viewer = section.querySelector(".gallery-viewer");
    const sliderMask = section.querySelector(".gallery-slider-mask");

    const prevButton = section.querySelector("#galleryPrev");
    const nextButton = section.querySelector("#galleryNext");
    const starsContainer = section.querySelector("#galleryStars");

    const slides = Array.from(
        section.querySelectorAll(".gallery-slide")
    );

    const dots = Array.from(
        section.querySelectorAll(".gallery-dot")
    );

    const revealItems = section.querySelectorAll(
        ".gallery-reveal"
    );

    if (!slider || !viewer || !slides.length) return;

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* =====================================
       CONFIGURACIÓN PERSONALIZABLE
    ====================================== */

    const galleryConfig = {
        desktopStars: 30,
        mobileStars: 18,

        desktopSparkles: 20,
        mobileSparkles: 12,

        transitionDuration: 800,

        swipeThreshold: 45,

        sparkleDurationMin: 650,
        sparkleDurationMax: 1150
    };

    /* =====================================
       VARIABLES DE CONTROL
    ====================================== */

    let currentSlide = slides.findIndex(
        slide => slide.classList.contains("is-active")
    );

    if (currentSlide < 0) currentSlide = 0;

    let sectionInView = false;
    let viewerInView = false;
    let galleryAwakened = false;
    let starsCreated = false;
    let isTransitioning = false;

    let lastMobileState = window.innerWidth <= 600;

    let transitionTimer = null;
    let resizeTimer = null;
    let transitionVersion = 0;

    let touchStartX = 0;
    let touchStartY = 0;
    let touchIdentifier = null;

    const buttonTimers = new Map();

    const random = (min, max) =>
        min + Math.random() * (max - min);

    const isMobile = () =>
        window.innerWidth <= 600;

    const canAnimate = () =>
        !motionPreference.matches &&
        !document.hidden;

    /* =====================================
       01. ESTRELLAS AMBIENTALES
    ====================================== */

    function createGalleryStars(force = false) {

        if (!starsContainer) return;

        if (motionPreference.matches) {
            starsContainer.replaceChildren();
            starsCreated = false;
            return;
        }

        if (starsCreated && !force) return;

        starsContainer.replaceChildren();

        const total = isMobile()
            ? galleryConfig.mobileStars
            : galleryConfig.desktopStars;

        const fragment =
            document.createDocumentFragment();

        for (let i = 0; i < total; i++) {

            const star = document.createElement("span");

            const large = i % 8 === 0;

            star.className = "gallery-star";
            star.textContent = large ? "✧" : "·";

            // Concentrar las estrellas en los laterales
            // para evitar saturar las pinturas.

            const rightSide = Math.random() > .5;

            star.style.left = `${
                rightSide
                    ? random(85, 98)
                    : random(2, 15)
            }%`;

            star.style.top = `${random(3, 97)}%`;

            star.style.fontSize = `${
                large
                    ? random(8, 12)
                    : random(3, 6)
            }px`;

            star.style.color =
                i % 3 === 0
                    ? "#ffffff"
                    : "#fff0bd";

            star.style.setProperty(
                "--gallery-star-duration",
                `${random(6, 12)}s`
            );

            star.style.animationDelay =
                `${-random(0, 10)}s`;

            fragment.appendChild(star);
        }

        starsContainer.appendChild(fragment);

        starsCreated = true;
    }

    /* =====================================
       02. ACTUALIZAR INDICADORES
    ====================================== */

    function updateIndicators() {

        dots.forEach((dot, index) => {

            const active = index === currentSlide;

            dot.classList.toggle("is-active", active);

            if (active) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }

        });
    }

    /* =====================================
       03. ACTUALIZAR ESTADO DE LAS OBRAS
    ====================================== */

    function updateSlides() {

        slides.forEach((slide, index) => {

            const active = index === currentSlide;

            slide.classList.toggle("is-active", active);

            slide.setAttribute(
                "aria-hidden",
                String(!active)
            );

            if ("inert" in slide) {
                slide.inert = !active;
            }

            if (!active) {
                slide.classList.remove("is-illuminated");
            }

        });

        updateIndicators();
    }

    /* =====================================
       04. POSICIÓN DEL CARRUSEL
    ====================================== */

    function setSliderPosition(animate = true) {

        slider.style.transition =
            animate && canAnimate()
                ? `transform ${galleryConfig.transitionDuration}ms cubic-bezier(.22,.61,.36,1)`
                : "none";

        slider.style.transform =
            `translateX(-${currentSlide * 100}%)`;
    }

    /* =====================================
       05. ILUMINAR LA OBRA ACTUAL
    ====================================== */

    function illuminateCurrentSlide() {

        const slide = slides[currentSlide];

        if (!slide) return;

        slide.classList.remove("is-illuminated");

        // Reiniciar la secuencia de iluminación.

        void slide.getBoundingClientRect();

        slide.classList.add("is-illuminated");
    }

    /* =====================================
       06. DESTELLOS ALREDEDOR DEL CUADRO
    ====================================== */

    function clearTransitionSparkles() {

        viewer.querySelectorAll(
            ".gallery-transition-spark"
        ).forEach(particle => particle.remove());
    }

    function createTransitionSparkles() {

        if (!canAnimate() || !viewerInView) return;

        const activeSlide = slides[currentSlide];

        const artwork = activeSlide?.querySelector(
            ".gallery-artwork img"
        );

        if (!artwork) return;

        clearTransitionSparkles();

        const viewerRect =
            viewer.getBoundingClientRect();

        const artRect =
            artwork.getBoundingClientRect();

        const total = isMobile()
            ? galleryConfig.mobileSparkles
            : galleryConfig.desktopSparkles;

        const fragment =
            document.createDocumentFragment();

        for (let i = 0; i < total; i++) {

            const sparkle =
                document.createElement("span");

            sparkle.className =
                "gallery-transition-spark";

            sparkle.textContent =
                i % 4 === 0
                    ? "✦"
                    : i % 3 === 0
                        ? "✧"
                        : "·";

            /* Distribuir alrededor de los bordes. */

            const side = i % 4;

            let x;
            let y;
            let moveX;
            let moveY;

            switch (side) {

                case 0:
                    // Borde superior.

                    x = random(0, artRect.width);
                    y = random(-5, 12);
                    moveX = random(-25, 25);
                    moveY = random(-45, -15);
                    break;

                case 1:
                    // Borde derecho.

                    x = artRect.width + random(-8, 5);
                    y = random(0, artRect.height);
                    moveX = random(12, 40);
                    moveY = random(-30, 30);
                    break;

                case 2:
                    // Borde inferior.

                    x = random(0, artRect.width);
                    y = artRect.height + random(-8, 5);
                    moveX = random(-25, 25);
                    moveY = random(15, 40);
                    break;

                default:
                    // Borde izquierdo.

                    x = random(-5, 8);
                    y = random(0, artRect.height);
                    moveX = random(-40, -12);
                    moveY = random(-30, 30);
                    break;
            }

            sparkle.style.left =
                `${artRect.left - viewerRect.left + x}px`;

            sparkle.style.top =
                `${artRect.top - viewerRect.top + y}px`;

            sparkle.style.fontSize =
                `${random(5, 15)}px`;

            sparkle.style.color =
                i % 2 === 0
                    ? "#ffffff"
                    : "#ffe1a0";

            sparkle.style.setProperty(
                "--gallery-spark-x",
                `${moveX}px`
            );

            sparkle.style.setProperty(
                "--gallery-spark-y",
                `${moveY}px`
            );

            sparkle.style.setProperty(
                "--gallery-spark-rotation",
                `${random(-90, 90)}deg`
            );

            const duration = random(
                galleryConfig.sparkleDurationMin,
                galleryConfig.sparkleDurationMax
            );

            const delay = random(0, 350);

            sparkle.style.setProperty(
                "--gallery-spark-duration",
                `${duration}ms`
            );

            sparkle.style.animationDelay =
                `${delay}ms`;

            sparkle.addEventListener(
                "animationend",
                () => sparkle.remove(),
                { once: true }
            );

            setTimeout(
                () => sparkle.remove(),
                duration + delay + 200
            );

            fragment.appendChild(sparkle);
        }

        viewer.appendChild(fragment);
    }

    /* =====================================
       07. FINALIZAR UNA TRANSICIÓN
    ====================================== */

    function finishTransition(version) {

        if (version !== transitionVersion) return;

        clearTimeout(transitionTimer);
        transitionTimer = null;

        isTransitioning = false;

        viewer.classList.remove("is-changing");

        if (galleryAwakened) {

            illuminateCurrentSlide();

            if (viewerInView && canAnimate()) {
                createTransitionSparkles();
            }
        }
    }

    /* =====================================
       08. CAMBIAR DE PINTURA
    ====================================== */

    function goToSlide(index) {

        if (isTransitioning || slides.length < 2) {
            return;
        }

        const target =
            ((index % slides.length) + slides.length)
            % slides.length;

        if (target === currentSlide) return;

        const previous = currentSlide;

        const wrapped =
            Math.abs(target - previous) === slides.length - 1;

        const adjacent =
            Math.abs(target - previous) === 1;

        // Evitar atravesar todas las pinturas
        // cuando regresamos del final al principio
        // o seleccionamos un indicador distante.

        const animate =
            canAnimate() &&
            adjacent &&
            !wrapped;

        isTransitioning = true;

        const version = ++transitionVersion;

        clearTransitionSparkles();

        slides.forEach(slide => {
            slide.classList.remove("is-illuminated");
        });

        viewer.classList.add("is-changing");

        currentSlide = target;

        updateSlides();

        setSliderPosition(animate);

        if (!animate) {

            finishTransition(version);

        } else {

            // Respaldo por si transitionend
            // no se ejecuta en el navegador.

            transitionTimer = setTimeout(() => {

                finishTransition(version);

            }, galleryConfig.transitionDuration + 80);
        }
    }

    /* FINALIZAR AL TERMINAR EL DESPLAZAMIENTO */

    slider.addEventListener(
        "transitionend",
        event => {

            if (
                event.target !== slider ||
                event.propertyName !== "transform" ||
                !isTransitioning
            ) return;

            finishTransition(transitionVersion);

        }
    );

    /* =====================================
       09. ILUMINACIÓN DE LAS FLECHAS
    ====================================== */

    function animateNavigationButton(button) {

        if (!button || !canAnimate()) return;

        clearTimeout(buttonTimers.get(button));

        button.classList.remove("is-pressed");

        void button.getBoundingClientRect();

        button.classList.add("is-pressed");

        buttonTimers.set(

            button,

            setTimeout(() => {

                button.classList.remove("is-pressed");

                buttonTimers.delete(button);

            }, 650)
        );
    }

    /* =====================================
       10. NAVEGACIÓN POR FLECHAS
    ====================================== */

    prevButton?.addEventListener("click", () => {

        if (isTransitioning) return;

        animateNavigationButton(prevButton);

        goToSlide(currentSlide - 1);

    });

    nextButton?.addEventListener("click", () => {

        if (isTransitioning) return;

        animateNavigationButton(nextButton);

        goToSlide(currentSlide + 1);

    });

    /* =====================================
       11. NAVEGACIÓN POR INDICADORES
    ====================================== */

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            goToSlide(index);

        });

    });

    /* =====================================
       12. NAVEGACIÓN TÁCTIL

       Permitir deslizar las pinturas sin
       bloquear el desplazamiento vertical.
    ====================================== */

    if (sliderMask) {

        sliderMask.addEventListener(

            "touchstart",

            event => {

                if (event.touches.length !== 1) {

                    touchIdentifier = null;
                    return;
                }

                const touch = event.touches[0];

                touchIdentifier = touch.identifier;

                touchStartX = touch.clientX;
                touchStartY = touch.clientY;

            },

            { passive: true }
        );

        sliderMask.addEventListener(

            "touchend",

            event => {

                if (
                    touchIdentifier === null ||
                    isTransitioning
                ) {

                    touchIdentifier = null;
                    return;
                }

                const touch = Array.from(
                    event.changedTouches
                ).find(
                    item => item.identifier === touchIdentifier
                );

                touchIdentifier = null;

                if (!touch) return;

                const deltaX =
                    touch.clientX - touchStartX;

                const deltaY =
                    touch.clientY - touchStartY;

                const horizontal =
                    Math.abs(deltaX) >
                    Math.abs(deltaY) * 1.3;

                if (
                    !horizontal ||
                    Math.abs(deltaX) <
                    galleryConfig.swipeThreshold
                ) return;

                if (deltaX < 0) {

                    goToSlide(currentSlide + 1);

                } else {

                    goToSlide(currentSlide - 1);

                }

            },

            { passive: true }
        );

        sliderMask.addEventListener(
            "touchcancel",
            () => {
                touchIdentifier = null;
            }
        );
    }

    /* =====================================
       13. NAVEGACIÓN MEDIANTE TECLADO
    ====================================== */

    viewer.setAttribute("tabindex", "0");

    viewer.setAttribute("role", "region");

    viewer.setAttribute(
        "aria-label",
        "Carrusel de pinturas de Vincent van Gogh"
    );

    viewer.setAttribute(
        "aria-roledescription",
        "Carrusel"
    );

    viewer.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {

            event.preventDefault();

            goToSlide(currentSlide + 1);

        } else if (event.key === "ArrowLeft") {

            event.preventDefault();

            goToSlide(currentSlide - 1);

        } else if (event.key === "Home") {

            event.preventDefault();

            goToSlide(0);

        } else if (event.key === "End") {

            event.preventDefault();

            goToSlide(slides.length - 1);
        }

    });

    /* =====================================
       14. DESPERTAR DE LA GALERÍA
    ====================================== */

    function awakenGallery() {

        if (galleryAwakened) return;

        galleryAwakened = true;

        viewer.classList.add("gallery-visible");

        section.classList.add("gallery-awakened");

        illuminateCurrentSlide();

        if (canAnimate()) {
            createTransitionSparkles();
        }
    }

    /* =====================================
       15. VISIBILIDAD GENERAL
    ====================================== */

    function updateVisibility() {

        const visible =
            sectionInView && !document.hidden;

        section.classList.toggle(
            "gallery-in-view",
            visible
        );

        if (visible) {

            createGalleryStars();

        } else {

            clearTransitionSparkles();

        }

        if (
            visible &&
            viewerInView &&
            !galleryAwakened
        ) {

            awakenGallery();

        }
    }

    /* =====================================
       16. MOSTRAR SIN ANIMACIONES
    ====================================== */

    function showImmediately() {

        revealItems.forEach(item => {

            item.classList.add("gallery-visible");

        });

        if (!galleryAwakened) {
            awakenGallery();
        }

        setSliderPosition(false);
    }

    /* =====================================
       17. OBSERVADORES DE DESPLAZAMIENTO
    ====================================== */

    function initializeObservers() {

        if (!("IntersectionObserver" in window)) {

            sectionInView = true;
            viewerInView = true;

            showImmediately();
            updateVisibility();

            return;
        }

        /* VISIBILIDAD GENERAL */

        const sectionObserver =
            new IntersectionObserver(([entry]) => {

                sectionInView = entry.isIntersecting;

                updateVisibility();

            }, {

                threshold: 0

            });

        sectionObserver.observe(section);

        /* APARICIÓN DE LOS BLOQUES */

        const revealObserver =
            new IntersectionObserver(

                (entries, observer) => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) return;

                        entry.target.classList.add(
                            "gallery-visible"
                        );

                        observer.unobserve(entry.target);

                    });

                },

                { threshold: .08 }
            );

        revealItems.forEach(item => {

            revealObserver.observe(item);

        });

        /* ENCENDIDO DEL MUSEO */

        const viewerObserver =
            new IntersectionObserver(([entry]) => {

                viewerInView =
                    entry.isIntersecting &&
                    entry.intersectionRatio >= .12;

                if (
                    viewerInView &&
                    !galleryAwakened &&
                    !document.hidden
                ) {

                    awakenGallery();

                }

                if (!viewerInView) {

                    clearTransitionSparkles();

                }

            }, {

                threshold: [0, .12]

            });

        viewerObserver.observe(viewer);

        section.classList.add("gallery-ready");
    }

    /* =====================================
       18. CAMBIOS DE TAMAÑO
    ====================================== */

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            if (isTransitioning) {

                setSliderPosition(false);

                finishTransition(transitionVersion);

            } else {

                setSliderPosition(false);

            }

            clearTransitionSparkles();

            const mobile = isMobile();

            if (mobile !== lastMobileState) {

                lastMobileState = mobile;

                starsCreated = false;

                if (sectionInView && !document.hidden) {

                    createGalleryStars(true);

                }
            }

        }, 200);

    });

    /* =====================================
       19. CAMBIOS DE PESTAÑA
    ====================================== */

    document.addEventListener(
        "visibilitychange",
        () => {

            if (document.hidden) {

                clearTransitionSparkles();

                if (isTransitioning) {

                    setSliderPosition(false);

                    finishTransition(transitionVersion);

                }
            }

            updateVisibility();

        }
    );

    /* =====================================
       20. ACCESIBILIDAD
    ====================================== */

    function handleMotionChange() {

        if (motionPreference.matches) {

            clearTransitionSparkles();

            starsContainer?.replaceChildren();

            starsCreated = false;

            if (isTransitioning) {

                setSliderPosition(false);

                finishTransition(transitionVersion);

            }

            showImmediately();

        } else if (sectionInView) {

            createGalleryStars(true);

        }
    }

    if (motionPreference.addEventListener) {

        motionPreference.addEventListener(
            "change",
            handleMotionChange
        );

    } else if (motionPreference.addListener) {

        motionPreference.addListener(
            handleMotionChange
        );

    }

    /* =====================================
       21. INICIALIZAR GALERÍA
    ====================================== */

    updateSlides();

    setSliderPosition(false);

    initializeObservers();

    if (motionPreference.matches) {

        showImmediately();

    }

})();

/* =========================================
   FIN DE LA SECCIÓN 08
   ENTRE PINCELADAS Y SUEÑOS
========================================= */


/* =========================================
   SWEET SIXTEEN ALEXANDRA

   SECCIÓN 09 - CÓDIGO DE VESTIMENTA
   LA ELEGANCIA DE UNA NOCHE ESTRELLADA
========================================= */

(() => {
    "use strict";

    /* =====================================
       ELEMENTOS PRINCIPALES
    ====================================== */

    const section = document.getElementById(
        "dresscode"
    );

    if (!section) return;

    const lightsContainer = section.querySelector(
        "#dresscodeLights"
    );

    const outfits = section.querySelector(
        ".dresscode-outfits"
    );

    const reservedColor = section.querySelector(
        ".dresscode-reserved-color"
    );

    const closing = section.querySelector(
        ".dresscode-closing"
    );

    const revealItems = section.querySelectorAll(
        ".dresscode-reveal"
    );

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* =====================================
       CONFIGURACIÓN PERSONALIZABLE
    ====================================== */

    const dresscodeConfig = {

        // Luces pequeñas y estrellas.

        desktopLights: 44,
        mobileLights: 28,

        // Luces amarillas desenfocadas.

        desktopBokeh: 15,
        mobileBokeh: 9,

        // Duración de los destellos.

        lightDurationMin: 5,
        lightDurationMax: 12,

        // Tamaño de las luces desenfocadas.

        bokehSizeMin: 18,
        bokehSizeMax: 60
    };


    /* =====================================
       VARIABLES DE CONTROL
    ====================================== */

    let sectionInView = false;

    let outfitsAwakened = false;

    let lightsCreated = false;

    let resizeTimer = null;

    let lastMobileState =
        window.innerWidth <= 600;


    /* FUNCIONES AUXILIARES */

    const random = (min, max) =>
        min + Math.random() * (max - min);

    const isMobile = () =>
        window.innerWidth <= 600;


    /* =====================================
       01. GENERAR DESTELLOS AMBIENTALES
    ====================================== */

    function createAmbientLights(fragment) {

        const total = isMobile()
            ? dresscodeConfig.mobileLights
            : dresscodeConfig.desktopLights;

        for (let i = 0; i < total; i++) {

            const light =
                document.createElement("span");

            const large = i % 8 === 0;

            light.className = "dresscode-light";

            light.textContent = large
                ? "✧"
                : "·";


            /* DISTRIBUCIÓN DE LAS LUCES */

            const side = Math.random() > .5;

            const lateralPosition = side
                ? random(78, 98)
                : random(2, 22);

            light.style.left = `${
                i % 3 === 0
                    ? random(8, 92)
                    : lateralPosition
            }%`;

            light.style.top =
                `${random(2, 98)}%`;


            /* TAMAÑO DE LOS DESTELLOS */

            light.style.fontSize = `${
                large
                    ? random(9, 15)
                    : random(3, 7)
            }px`;


            /* TONOS AMARILLOS Y DORADOS */

            const lightColors = [
                "#fff8df",
                "#ffe1a0",
                "#f5d58c",
                "#e9c77d"
            ];

            light.style.color =
                lightColors[
                    i % lightColors.length
                ];


            /* DURACIÓN INDIVIDUAL */

            light.style.setProperty(

                "--dress-light-duration",

                `${random(
                    dresscodeConfig.lightDurationMin,
                    dresscodeConfig.lightDurationMax
                )}s`
            );


            /* EVITAR DESTELLOS SIMULTÁNEOS */

            light.style.animationDelay =
                `${-random(0, 12)}s`;

            fragment.appendChild(light);
        }
    }


    /* =====================================
       02. CREAR LUCES TIPO BOKEH

       Luces amarillas desenfocadas.
    ====================================== */

    function createBokehLights(fragment) {

        const total = isMobile()
            ? dresscodeConfig.mobileBokeh
            : dresscodeConfig.desktopBokeh;

        for (let i = 0; i < total; i++) {

            const bokeh =
                document.createElement("span");

            bokeh.className = "dresscode-bokeh";


            /* DISTRIBUCIÓN LATERAL */

            const rightSide =
                Math.random() > .5;

            bokeh.style.left = `${
                rightSide
                    ? random(83, 97)
                    : random(1, 17)
            }%`;

            bokeh.style.top =
                `${random(5, 95)}%`;


            /* TAMAÑO VARIABLE */

            const size = random(
                dresscodeConfig.bokehSizeMin,
                dresscodeConfig.bokehSizeMax
            );

            bokeh.style.width = `${size}px`;

            bokeh.style.height = `${size}px`;


            /* DESPLAZAMIENTO SUAVE */

            bokeh.style.setProperty(
                "--dress-bokeh-x",
                `${random(-12, 12)}px`
            );

            bokeh.style.setProperty(
                "--dress-bokeh-y",
                `${random(-22, -7)}px`
            );


            /* DURACIÓN DE CADA LUZ */

            bokeh.style.setProperty(
                "--dress-bokeh-duration",
                `${random(8, 15)}s`
            );

            bokeh.style.animationDelay =
                `${-random(0, 14)}s`;

            fragment.appendChild(bokeh);
        }
    }


    /* =====================================
       03. INICIALIZAR LA AMBIENTACIÓN
    ====================================== */

    function initializeLights(force = false) {

        if (!lightsContainer) return;

        if (motionPreference.matches) {

            lightsContainer.replaceChildren();

            lightsCreated = false;

            return;
        }

        if (lightsCreated && !force) return;

        lightsContainer.replaceChildren();

        const fragment =
            document.createDocumentFragment();


        /* CREAR AMBOS TIPOS DE LUCES */

        createBokehLights(fragment);

        createAmbientLights(fragment);

        lightsContainer.appendChild(fragment);

        lightsCreated = true;
    }


    /* =====================================
       04. ACTIVAR LOS REFLECTORES

       Esta animación se ejecuta una sola vez.
    ====================================== */

    function awakenOutfits() {

        if (outfitsAwakened) return;

        outfitsAwakened = true;

        const outfitCard = outfits?.closest(
            ".dresscode-card"
        );

        outfitCard?.classList.add(
            "dresscode-visible"
        );

        section.classList.add(
            "dresscode-awakened"
        );
    }


    /* =====================================
       05. VISIBILIDAD GENERAL
    ====================================== */

    function updateVisibility() {

        const visible =
            sectionInView && !document.hidden;

        section.classList.toggle(
            "dresscode-in-view",
            visible
        );

        if (visible) {
            initializeLights();
        }
    }


    /* =====================================
       06. MOSTRAR TODOS LOS ELEMENTOS

       Respaldo para navegadores antiguos
       y movimiento reducido.
    ====================================== */

    function showImmediately() {

        revealItems.forEach(item => {

            item.classList.add(
                "dresscode-visible"
            );
        });

        reservedColor?.classList.add(
            "is-revealed"
        );

        closing?.classList.add(
            "is-revealed"
        );

        awakenOutfits();
    }


    /* =====================================
       07. OBSERVADORES DE DESPLAZAMIENTO
    ====================================== */

    function initializeObservers() {

        /* RESPALDO DE COMPATIBILIDAD */

        if (!("IntersectionObserver" in window)) {

            sectionInView = true;

            showImmediately();

            updateVisibility();

            return;
        }


        /* =================================
           VISIBILIDAD DE LA SECCIÓN
        ================================== */

        const sectionObserver =
            new IntersectionObserver(

                ([entry]) => {

                    sectionInView =
                        entry.isIntersecting;

                    updateVisibility();

                },

                {
                    threshold: 0
                }
            );

        sectionObserver.observe(section);


        /* =================================
           REVELACIÓN DE ENCABEZADOS
        ================================== */

        const revealObserver =
            new IntersectionObserver(

                (entries, observer) => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        entry.target.classList.add(
                            "dresscode-visible"
                        );

                        observer.unobserve(
                            entry.target
                        );
                    });

                },

                {
                    threshold: 0
                }
            );

        revealItems.forEach(item => {

            revealObserver.observe(item);
        });


        /* =================================
           ENCENDIDO DE LOS ATUENDOS
        ================================== */

        if (outfits) {

            const outfitsObserver =
                new IntersectionObserver(

                    (entries, observer) => {

                        entries.forEach(entry => {

                            if (
                                !entry.isIntersecting ||
                                entry.intersectionRatio < .15
                            ) return;

                            awakenOutfits();

                            observer.unobserve(
                                entry.target
                            );

                        });

                    },

                    {
                        threshold: [0, .15]
                    }
                );

            outfitsObserver.observe(outfits);

        } else {

            awakenOutfits();
        }


        /* =================================
           AVISO DEL COLOR RESERVADO
           Y FIRMA FINAL
        ================================== */

        const detailsObserver =
            new IntersectionObserver(

                (entries, observer) => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        entry.target.classList.add(
                            "is-revealed"
                        );

                        observer.unobserve(
                            entry.target
                        );
                    });

                },

                {
                    threshold: .12
                }
            );


        if (reservedColor) {
            detailsObserver.observe(reservedColor);
        }

        if (closing) {
            detailsObserver.observe(closing);
        }


        /* ACTIVAR ESTADOS INICIALES */

        section.classList.add(
            "dresscode-ready"
        );
    }


    /* =====================================
       08. CAMBIOS DE TAMAÑO DE PANTALLA
    ====================================== */

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            const mobile = isMobile();

            if (mobile === lastMobileState) {
                return;
            }

            lastMobileState = mobile;

            lightsCreated = false;

            if (
                sectionInView &&
                !document.hidden
            ) {

                initializeLights(true);
            }

        }, 250);

    });


    /* =====================================
       09. CAMBIOS DE PESTAÑA
    ====================================== */

    document.addEventListener(

        "visibilitychange",

        () => {

            updateVisibility();

        }
    );


    /* =====================================
       10. ACCESIBILIDAD
    ====================================== */

    function handleMotionChange() {

        if (motionPreference.matches) {

            showImmediately();

            lightsContainer?.replaceChildren();

            lightsCreated = false;

        } else if (sectionInView) {

            initializeLights(true);
        }
    }


    if (motionPreference.addEventListener) {

        motionPreference.addEventListener(
            "change",
            handleMotionChange
        );

    } else if (motionPreference.addListener) {

        motionPreference.addListener(
            handleMotionChange
        );
    }


    /* =====================================
       11. INICIALIZACIÓN DE LA SECCIÓN 09
    ====================================== */

    initializeObservers();

    if (motionPreference.matches) {

        showImmediately();
    }

})();


/* =========================================
   FIN DE LA SECCIÓN 09
   LA ELEGANCIA DE UNA NOCHE ESTRELLADA
========================================= */



/* =========================================
   SWEET SIXTEEN ALEXANDRA

   SECCIÓN 10 - CONFIRMACIÓN DE ASISTENCIA
   UNA CARTA PARA TI
========================================= */

(() => {
    "use strict";

    /* =====================================
       ELEMENTOS PRINCIPALES
    ====================================== */

    const section = document.getElementById(
        "confirmacion"
    );

    if (!section) return;

    const scene = section.querySelector(
        "#rsvpScene"
    );

    const envelope = section.querySelector(
        "#rsvpEnvelope"
    );

    const letter = section.querySelector(
        "#rsvpLetter"
    );

    const openSeal = section.querySelector(
        "#rsvpOpenSeal"
    );

    const closeLetter = section.querySelector(
        "#rsvpCloseLetter"
    );

    const confirmButton = section.querySelector(
        "#rsvpConfirmButton"
    );

    const hint = section.querySelector(
        "#rsvpHint"
    );

    const ambientParticles = section.querySelector(
        "#rsvpParticles"
    );

    const openingParticles = section.querySelector(
        "#rsvpOpeningParticles"
    );

    const buttonParticles = section.querySelector(
        "#rsvpButtonParticles"
    );

    const revealItems = section.querySelectorAll(
        ".rsvp-reveal"
    );

    if (!scene || !envelope || !letter || !openSeal) {
        return;
    }


    /* =====================================
       PREFERENCIAS DE MOVIMIENTO
    ====================================== */

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const random = (min, max) =>
        min + Math.random() * (max - min);

    const isMobile = () =>
        window.innerWidth <= 600;

    const canAnimate = () =>
        !motionPreference.matches &&
        !document.hidden;


    /* =====================================
       CONFIGURACIÓN PERSONALIZABLE
    ====================================== */

    const rsvpConfig = {

        // ESTRELLAS AMBIENTALES

        desktopParticles: 40,
        mobileParticles: 24,

        // LUCES AMARILLAS DESENFOCADAS

        desktopBokeh: 12,
        mobileBokeh: 7,

        // DESTELLOS AL ABRIR EL SOBRE

        desktopOpeningSparkles: 40,
        mobileOpeningSparkles: 28,

        // DESTELLOS DEL BOTÓN

        desktopButtonSparkles: 28,
        mobileButtonSparkles: 18,

        // DURACIÓN DE LA SECUENCIA

        sealReleaseDuration: 450,
        flapOpeningDuration: 1000,
        letterOpeningDuration: 1400,

        letterClosingDuration: 1400,
        flapClosingDuration: 900,
        sealReturnDuration: 550,

        // MENSAJES

        closedMessage:
            "Toca el sello para descubrir tu carta",

        openingMessage:
            "Un pequeño mensaje escrito con mucho cariño...",

        openedMessage:
            "Será un sueño compartir esta noche contigo.",

        closingMessage:
            "Guardando un pequeño recuerdo..."
    };


    /* =====================================
       VARIABLES DE CONTROL
    ====================================== */

    let state = "closed";

    let sectionInView = false;

    let ambientCreated = false;

    let lastMobileState = isMobile();

    let resizeTimer = null;

    let buttonTimer = null;

    let sequenceVersion = 0;

    const pendingTimers = new Set();


    /* =====================================
       01. TEMPORIZADORES CONTROLADOS
    ====================================== */

    function schedule(callback, delay, version) {

        const timer = setTimeout(() => {

            pendingTimers.delete(timer);

            if (version !== sequenceVersion) return;

            callback();

        }, delay);

        pendingTimers.add(timer);

        return timer;
    }


    function clearSequenceTimers() {

        pendingTimers.forEach(timer => {
            clearTimeout(timer);
        });

        pendingTimers.clear();
    }


    /* =====================================
       02. ACTUALIZAR MENSAJES
    ====================================== */

    function updateHint(message) {

        if (!hint) return;

        hint.textContent = message;
    }


    /* =====================================
       03. ACCESIBILIDAD DE LA CARTA
    ====================================== */

    function setLetterAccessible(accessible) {

        letter.setAttribute(
            "aria-hidden",
            String(!accessible)
        );

        letter.inert = !accessible;

        // Respaldo para navegadores que no
        // implementan completamente inert.

        if (confirmButton) {

            if (accessible) {

                confirmButton.removeAttribute(
                    "tabindex"
                );

                confirmButton.removeAttribute(
                    "aria-disabled"
                );

            } else {

                confirmButton.setAttribute(
                    "tabindex",
                    "-1"
                );

                confirmButton.setAttribute(
                    "aria-disabled",
                    "true"
                );
            }
        }

        openSeal.setAttribute(
            "aria-expanded",
            String(accessible)
        );
    }


    /* =====================================
       04. CREAR ESTRELLAS AMBIENTALES
    ====================================== */

    function createAmbientStars(fragment) {

        const total = isMobile()
            ? rsvpConfig.mobileParticles
            : rsvpConfig.desktopParticles;

        const colors = [
            "#fff8ea",
            "#fff0bd",
            "#e9c77d",
            "#f5d58c"
        ];

        for (let i = 0; i < total; i++) {

            const particle =
                document.createElement("span");

            const large = i % 7 === 0;

            particle.className = "rsvp-particle";

            particle.textContent =
                large ? "✧" : "·";

            const rightSide =
                Math.random() > .5;

            particle.style.left = `${
                i % 3 === 0
                    ? random(5, 95)
                    : rightSide
                        ? random(82, 98)
                        : random(2, 18)
            }%`;

            particle.style.top =
                `${random(2, 98)}%`;

            particle.style.fontSize = `${
                large
                    ? random(9, 14)
                    : random(3, 7)
            }px`;

            particle.style.color =
                colors[i % colors.length];

            particle.style.setProperty(
                "--rsvp-particle-duration",
                `${random(5, 12)}s`
            );

            particle.style.animationDelay =
                `${-random(0, 12)}s`;

            fragment.appendChild(particle);
        }
    }


    /* =====================================
       05. CREAR LUCES AMARILLAS BOKEH
    ====================================== */

    function createBokehLights(fragment) {

        const total = isMobile()
            ? rsvpConfig.mobileBokeh
            : rsvpConfig.desktopBokeh;

        for (let i = 0; i < total; i++) {

            const bokeh =
                document.createElement("span");

            bokeh.className = "rsvp-bokeh";

            const size = random(18, 55);

            bokeh.style.width = `${size}px`;

            bokeh.style.height = `${size}px`;

            const rightSide =
                Math.random() > .5;

            bokeh.style.left = `${
                rightSide
                    ? random(83, 97)
                    : random(1, 17)
            }%`;

            bokeh.style.top =
                `${random(4, 96)}%`;

            bokeh.style.setProperty(
                "--rsvp-bokeh-x",
                `${random(-12, 12)}px`
            );

            bokeh.style.setProperty(
                "--rsvp-bokeh-y",
                `${random(-20, -8)}px`
            );

            bokeh.style.setProperty(
                "--rsvp-bokeh-duration",
                `${random(8, 15)}s`
            );

            bokeh.style.animationDelay =
                `${-random(0, 14)}s`;

            fragment.appendChild(bokeh);
        }
    }


    /* =====================================
       06. INICIALIZAR AMBIENTACIÓN
    ====================================== */

    function initializeAmbient(force = false) {

        if (!ambientParticles) return;

        if (motionPreference.matches) {

            ambientParticles.replaceChildren();

            ambientCreated = false;

            return;
        }

        if (ambientCreated && !force) return;

        ambientParticles.replaceChildren();

        const fragment =
            document.createDocumentFragment();

        createBokehLights(fragment);

        createAmbientStars(fragment);

        ambientParticles.appendChild(fragment);

        ambientCreated = true;
    }


    /* =====================================
       07. GENERAR RÁFAGA DE DESTELLOS

       Función reutilizable para el sello
       y el botón de confirmación.
    ====================================== */

    function createSparkBurst(
        origin,
        container,
        total,
        className,
        distanceMin = 30,
        distanceMax = 120
    ) {

        if (
            !origin ||
            !container ||
            !canAnimate()
        ) return;

        container.replaceChildren();

        const originRect =
            origin.getBoundingClientRect();

        const containerRect =
            container.getBoundingClientRect();

        const centerX =
            originRect.left -
            containerRect.left +
            originRect.width / 2;

        const centerY =
            originRect.top -
            containerRect.top +
            originRect.height / 2;

        const fragment =
            document.createDocumentFragment();

        for (let i = 0; i < total; i++) {

            const spark =
                document.createElement("span");

            spark.className = className;

            spark.textContent =
                i % 4 === 0
                    ? "✦"
                    : i % 3 === 0
                        ? "✧"
                        : "·";

            const angle =
                i / total * Math.PI * 2 +
                random(-.15, .15);

            const distance = random(
                distanceMin,
                distanceMax
            );

            const moveX =
                Math.cos(angle) * distance;

            const moveY =
                Math.sin(angle) * distance;

            spark.style.left =
                `${centerX + random(-8, 8)}px`;

            spark.style.top =
                `${centerY + random(-8, 8)}px`;

            spark.style.fontSize =
                `${random(5, 18)}px`;

            spark.style.color =
                i % 2 === 0
                    ? "#ffffff"
                    : "#f5d58c";

            spark.style.setProperty(
                "--rsvp-spark-x",
                `${moveX}px`
            );

            spark.style.setProperty(
                "--rsvp-spark-y",
                `${moveY}px`
            );

            spark.style.setProperty(
                "--rsvp-spark-rotation",
                `${random(-120, 120)}deg`
            );

            const duration = random(750, 1400);

            const delay = random(0, 180);

            spark.style.setProperty(
                "--rsvp-spark-duration",
                `${duration}ms`
            );

            spark.style.animationDelay =
                `${delay}ms`;

            spark.addEventListener(

                "animationend",

                () => spark.remove(),

                { once: true }
            );

            // Respaldo de limpieza.

            setTimeout(
                () => spark.remove(),
                duration + delay + 200
            );

            fragment.appendChild(spark);
        }

        container.appendChild(fragment);
    }


    /* =====================================
       08. DESTELLOS DE APERTURA
    ====================================== */

    function createOpeningSparkles() {

        const total = isMobile()
            ? rsvpConfig.mobileOpeningSparkles
            : rsvpConfig.desktopOpeningSparkles;

        createSparkBurst(

            openSeal,

            openingParticles,

            total,

            "rsvp-opening-spark",

            35,

            isMobile() ? 120 : 160
        );
    }


    /* =====================================
       09. DESTELLOS DE CONFIRMACIÓN
    ====================================== */

    function createButtonSparkles() {

        const total = isMobile()
            ? rsvpConfig.mobileButtonSparkles
            : rsvpConfig.desktopButtonSparkles;

        createSparkBurst(

            confirmButton,

            buttonParticles,

            total,

            "rsvp-button-spark",

            25,

            isMobile() ? 85 : 120
        );
    }


    /* =====================================
       10. FINALIZAR APERTURA
    ====================================== */

    function finishOpening(
        moveFocus = false,
        scrollToLetter = false
    ) {

        clearSequenceTimers();

        section.classList.remove(
            "rsvp-opening",
            "rsvp-closing",
            "rsvp-flap-closing",
            "rsvp-seal-returning"
        );

        section.classList.add(
            "rsvp-seal-released",
            "rsvp-flap-open",
            "rsvp-opened",
            "rsvp-reading"
        );

        state = "open";

        openSeal.disabled = true;

        setLetterAccessible(true);

        if (closeLetter) {

            closeLetter.hidden = false;

            closeLetter.disabled = false;
        }

        updateHint(
            rsvpConfig.openedMessage
        );


        /* MOVER EL FOCO PARA USUARIOS
           QUE UTILIZAN EL TECLADO */

        if (moveFocus && confirmButton) {

            confirmButton.focus({
                preventScroll: true
            });
        }


        /* LA CARTA QUEDA ENCIMA DEL SOBRE */

        if (scrollToLetter && !document.hidden) {

            letter.scrollIntoView({

                behavior: canAnimate()
                    ? "smooth"
                    : "auto",

                block: "start"

            });
        }
    }


    /* =====================================
       11. APERTURA INTERACTIVA
    ====================================== */

    function openInvitationLetter(event) {

        // Evitar múltiples aperturas.

        if (state !== "closed") return;

        clearSequenceTimers();

        const version = ++sequenceVersion;

        const keyboardInteraction =
            event?.detail === 0;

        state = "opening";

        openSeal.disabled = true;

        section.classList.remove(
            "rsvp-reading",
            "rsvp-seal-returning",
            "rsvp-flap-closing"
        );

        section.classList.add(
            "rsvp-opening"
        );

        updateHint(
            rsvpConfig.openingMessage
        );


        /* MOVIMIENTO REDUCIDO */

        if (!canAnimate()) {

            finishOpening(
                keyboardInteraction,
                true
            );

            return;
        }


        /* FASE 1
           DESTELLOS Y LIBERACIÓN DEL SELLO */

        createOpeningSparkles();

        section.classList.add(
            "rsvp-seal-released"
        );


        /* FASE 2
           APERTURA TRIDIMENSIONAL */

        schedule(() => {

            section.classList.add(
                "rsvp-flap-open"
            );

        }, rsvpConfig.sealReleaseDuration, version);


        /* FASE 3
           SALIDA PROGRESIVA DE LA CARTA */

        const letterStart =
            rsvpConfig.sealReleaseDuration +
            rsvpConfig.flapOpeningDuration - 150;

        schedule(() => {

            section.classList.add(
                "rsvp-opened"
            );

        }, letterStart, version);


        /* FASE 4
           REVELACIÓN DEL MENSAJE */

        schedule(() => {

            section.classList.add(
                "rsvp-reading"
            );

        }, letterStart + 350, version);


        /* FASE 5
           FINALIZAR LA APERTURA */

        schedule(() => {

            finishOpening(
                keyboardInteraction,
                true
            );

        },

        letterStart +
        rsvpConfig.letterOpeningDuration,

        version);
    }


    /* =====================================
       12. FINALIZAR EL CIERRE
    ====================================== */

    function finishClosing(moveFocus = false) {

        clearSequenceTimers();

        section.classList.remove(
            "rsvp-opening",
            "rsvp-opened",
            "rsvp-reading",
            "rsvp-closing",
            "rsvp-flap-open",
            "rsvp-flap-closing",
            "rsvp-seal-released",
            "rsvp-seal-returning"
        );

        openingParticles?.replaceChildren();

        buttonParticles?.replaceChildren();

        setLetterAccessible(false);

        if (closeLetter) {

            closeLetter.hidden = true;

            closeLetter.disabled = false;
        }

        state = "closed";

        openSeal.disabled = false;

        updateHint(
            rsvpConfig.closedMessage
        );

        if (moveFocus) {

            openSeal.focus({
                preventScroll: true
            });
        }
    }


    /* =====================================
       13. CERRAR LA CARTA
    ====================================== */

    function closeInvitationLetter(event) {

        if (state !== "open") return;

        clearSequenceTimers();

        const version = ++sequenceVersion;

        const keyboardInteraction =
            event?.detail === 0;

        state = "closing";

        if (closeLetter) {
            closeLetter.disabled = true;
        }

        setLetterAccessible(false);

        updateHint(
            rsvpConfig.closingMessage
        );

        section.classList.add(
            "rsvp-closing"
        );

        openingParticles?.replaceChildren();

        buttonParticles?.replaceChildren();


        /* MOVIMIENTO REDUCIDO */

        if (!canAnimate()) {

            finishClosing(
                keyboardInteraction
            );

            return;
        }


        /* FASE 1
           GUARDAR LA CARTA */

        section.classList.remove(
            "rsvp-reading",
            "rsvp-opened"
        );


        /* FASE 2
           CERRAR LA SOLAPA */

        schedule(() => {

            section.classList.remove(
                "rsvp-flap-open"
            );

            section.classList.add(
                "rsvp-flap-closing"
            );

        }, rsvpConfig.letterClosingDuration, version);


        /* FASE 3
           RESTAURAR EL SELLO */

        const sealReturnStart =
            rsvpConfig.letterClosingDuration +
            rsvpConfig.flapClosingDuration;

        schedule(() => {

            section.classList.remove(
                "rsvp-flap-closing",
                "rsvp-seal-released"
            );

            section.classList.add(
                "rsvp-seal-returning"
            );

        }, sealReturnStart, version);


        /* FASE 4
           RESTABLECER EL SOBRE */

        schedule(() => {

            finishClosing(
                keyboardInteraction
            );

            if (!document.hidden) {

                envelope.scrollIntoView({

                    behavior: canAnimate()
                        ? "smooth"
                        : "auto",

                    block: "center"
                });
            }

        },

        sealReturnStart +
        rsvpConfig.sealReturnDuration,

        version);
    }


    /* =====================================
       14. EVENTOS DE APERTURA Y CIERRE
    ====================================== */

    openSeal.addEventListener(

        "click",

        openInvitationLetter
    );

    closeLetter?.addEventListener(

        "click",

        closeInvitationLetter
    );


    /* =====================================
       15. CONFIRMACIÓN POR WHATSAPP

       Se mantiene la navegación nativa
       del enlace definido en index.html.
    ====================================== */

    confirmButton?.addEventListener(

        "click",

        event => {

            if (state !== "open") {

                event.preventDefault();

                return;
            }

            if (!canAnimate()) return;

            clearTimeout(buttonTimer);

            confirmButton.classList.remove(
                "is-pressed"
            );

            void confirmButton.getBoundingClientRect();

            confirmButton.classList.add(
                "is-pressed"
            );

            createButtonSparkles();

            buttonTimer = setTimeout(() => {

                confirmButton.classList.remove(
                    "is-pressed"
                );

            }, 800);


            /*
             * NO utilizar preventDefault
             * en el estado abierto.
             *
             * NO retrasar window.open.
             *
             * El navegador abrirá directamente
             * el enlace de WhatsApp.
             */
        }
    );


    /* =====================================
       16. NAVEGACIÓN MEDIANTE TECLADO
    ====================================== */

    section.addEventListener(

        "keydown",

        event => {

            if (
                event.key === "Escape" &&
                state === "open"
            ) {

                event.preventDefault();

                closeInvitationLetter({
                    detail: 0
                });
            }
        }
    );


    /* =====================================
       17. VISIBILIDAD DE LA SECCIÓN
    ====================================== */

    function updateVisibility() {

        const visible =
            sectionInView &&
            !document.hidden;

        section.classList.toggle(

            "rsvp-in-view",

            visible
        );

        if (visible) {

            initializeAmbient();

        } else {

            openingParticles?.replaceChildren();

            buttonParticles?.replaceChildren();
        }
    }


    /* =====================================
       18. REVELACIÓN SIN ANIMACIONES
    ====================================== */

    function revealImmediately() {

        revealItems.forEach(item => {

            item.classList.add(
                "rsvp-visible"
            );
        });
    }


    /* =====================================
       19. OBSERVADORES DE DESPLAZAMIENTO
    ====================================== */

    function initializeObservers() {

        if (!("IntersectionObserver" in window)) {

            sectionInView = true;

            revealImmediately();

            updateVisibility();

            return;
        }


        /* VISIBILIDAD GENERAL */

        const sectionObserver =
            new IntersectionObserver(

                ([entry]) => {

                    sectionInView =
                        entry.isIntersecting;

                    updateVisibility();

                },

                { threshold: 0 }
            );

        sectionObserver.observe(section);


        /* REVELACIÓN DE LOS BLOQUES */

        const revealObserver =
            new IntersectionObserver(

                (entries, observer) => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        entry.target.classList.add(
                            "rsvp-visible"
                        );

                        observer.unobserve(
                            entry.target
                        );
                    });
                },

                { threshold: .08 }
            );

        revealItems.forEach(item => {

            revealObserver.observe(item);
        });

        section.classList.add(
            "rsvp-ready"
        );
    }


    /* =====================================
       20. CAMBIOS DE TAMAÑO DE PANTALLA
    ====================================== */

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            const mobile = isMobile();

            if (mobile === lastMobileState) {
                return;
            }

            lastMobileState = mobile;

            ambientCreated = false;

            if (
                sectionInView &&
                !document.hidden
            ) {

                initializeAmbient(true);
            }

        }, 250);

    });


    /* =====================================
       21. CAMBIOS DE PESTAÑA
    ====================================== */

    document.addEventListener(

        "visibilitychange",

        () => {

            if (document.hidden) {

                openingParticles?.replaceChildren();

                buttonParticles?.replaceChildren();

                // Completar la secuencia para
                // evitar estados incompletos.

                if (state === "opening") {

                    finishOpening(false, false);

                } else if (state === "closing") {

                    finishClosing(false);
                }
            }

            updateVisibility();
        }
    );


    /* =====================================
       22. CAMBIOS EN MOVIMIENTO REDUCIDO
    ====================================== */

    function handleMotionChange() {

        if (motionPreference.matches) {

            revealImmediately();

            ambientParticles?.replaceChildren();

            openingParticles?.replaceChildren();

            buttonParticles?.replaceChildren();

            ambientCreated = false;

            if (state === "opening") {

                finishOpening(false, false);

            } else if (state === "closing") {

                finishClosing(false);
            }

        } else if (sectionInView) {

            initializeAmbient(true);
        }
    }


    if (motionPreference.addEventListener) {

        motionPreference.addEventListener(

            "change",

            handleMotionChange
        );

    } else if (motionPreference.addListener) {

        motionPreference.addListener(
            handleMotionChange
        );
    }


    /* =====================================
       23. INICIALIZACIÓN
    ====================================== */

    finishClosing(false);

    initializeObservers();

    if (motionPreference.matches) {

        revealImmediately();
    }

})();


/* =========================================
   FIN DE LA SECCIÓN 10
   UNA CARTA PARA TI
========================================= */


/* =========================================
   SWEET SIXTEEN ALEXANDRA

   SECCIÓN 11 - DESPEDIDA CINEMATOGRÁFICA
   HASTA QUE LAS ESTRELLAS NOS REÚNAN
========================================= */

(() => {

    "use strict";

    /* =====================================
       INICIALIZACIÓN
    ====================================== */

    function initializeFarewell() {

        const section = document.getElementById(
            "despedida"
        );

        if (!section) return;

        if (section.dataset.initialized === "true") {
            return;
        }

        section.dataset.initialized = "true";


        /* =================================
           01. ELEMENTOS PRINCIPALES
        ================================== */

        const starsContainer = section.querySelector(
            "#farewellStars"
        );

        const shootingContainer = section.querySelector(
            "#farewellShootingStars"
        );

        const petalsContainer = section.querySelector(
            "#farewellPetals"
        );

        const firefliesContainer = section.querySelector(
            "#farewellFireflies"
        );

        const signatureArea = section.querySelector(
            "#farewellSignature"
        );

        const signatureScene = section.querySelector(
            ".farewell-signature-scene"
        );

        const signatureText = section.querySelector(
            ".farewell-signature"
        );

        const signatureLight = section.querySelector(
            "#farewellSignatureLight"
        );

        const signatureParticles = section.querySelector(
            "#farewellSignatureParticles"
        );

        const signaturePath = section.querySelector(
            "#farewellSignaturePath"
        );

        const landscape = section.querySelector(
            ".farewell-landscape"
        );

        const revealItems = section.querySelectorAll(
            ".farewell-reveal"
        );


        /* =================================
           02. CONFIGURACIÓN PERSONALIZABLE
        ================================== */

        const farewellConfig = {

            // ESTRELLAS DEL CIELO

            desktopStars: 65,
            mobileStars: 40,

            // ESTRELLAS FUGACES

            desktopShootingStars: 3,
            mobileShootingStars: 2,

            // PÉTALOS FLOTANTES

            desktopPetals: 12,
            mobilePetals: 7,

            // LUCIÉRNAGAS

            desktopFireflies: 22,
            mobileFireflies: 14,

            // FIRMA LUMINOSA

            signatureDuration: 3000,

            signatureDelay: 650,

            signatureTrailDuration: 1600,

            desktopSignatureSparkles: 38,

            mobileSignatureSparkles: 25
        };


        /* =================================
           03. VARIABLES DE CONTROL
        ================================== */

        const motionPreference = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let sectionInView = false;

        let ambientCreated = false;

        let landscapeInView = false;

        let signatureStarted = false;

        let signatureCompleted = false;

        let signatureFrame = null;

        let signatureDelayTimer = null;

        let resizeTimer = null;

        let lastMobileState =
            window.innerWidth <= 600;


        /* =================================
           04. FUNCIONES AUXILIARES
        ================================== */

        const random = (min, max) =>
            min + Math.random() * (max - min);

        const isMobile = () =>
            window.innerWidth <= 600;

        const canAnimate = () =>

            !motionPreference.matches &&

            !document.hidden;


        /* =================================
           05. CREAR ESTRELLAS AMBIENTALES
        ================================== */

        function createStars() {

            if (!starsContainer) return;

            starsContainer.replaceChildren();

            const total = isMobile()
                ? farewellConfig.mobileStars
                : farewellConfig.desktopStars;

            const fragment =
                document.createDocumentFragment();

            const colors = [

                "#fff8ea",

                "#fff0bd",

                "#f5d58c",

                "#e9c77d",

                "#e7efff"
            ];

            for (let i = 0; i < total; i++) {

                const star =
                    document.createElement("span");

                const large = i % 8 === 0;

                star.className = large

                    ? "farewell-star is-large"

                    : "farewell-star";

                star.textContent = large

                    ? "✧"

                    : "·";


                /* Distribución del cielo. */

                const rightSide =
                    Math.random() > .5;

                star.style.left = `${

                    i % 3 === 0

                        ? random(5, 95)

                        : rightSide

                            ? random(82, 98)

                            : random(2, 18)

                }%`;

                star.style.top =
                    `${random(3, 95)}%`;


                /* Tamaño individual. */

                star.style.fontSize = `${

                    large

                        ? random(10, 17)

                        : random(4, 8)

                }px`;

                star.style.color =
                    colors[i % colors.length];


                /* Destellos independientes. */

                star.style.setProperty(

                    "--star-duration",

                    `${random(5, 12)}s`
                );

                star.style.animationDelay =
                    `${-random(0, 12)}s`;

                fragment.appendChild(star);
            }

            starsContainer.appendChild(fragment);
        }


        /* =================================
           06. CREAR ESTRELLAS FUGACES
        ================================== */

        function createShootingStars() {

            if (!shootingContainer) return;

            shootingContainer.replaceChildren();

            const total = isMobile()

                ? farewellConfig.mobileShootingStars

                : farewellConfig.desktopShootingStars;

            const fragment =
                document.createDocumentFragment();

            for (let i = 0; i < total; i++) {

                const star =
                    document.createElement("span");

                star.className =
                    "farewell-shooting-star";

                const distanceX =
                    random(220, 430);

                const distanceY =
                    random(140, 230);

                const angle =

                    -Math.atan2(

                        distanceY,

                        distanceX

                    ) * 180 / Math.PI;


                /* Posición en la zona superior. */

                star.style.left =
                    `${random(65, 105)}%`;

                star.style.top =
                    `${random(4, 18)}%`;


                /* Longitud y trayectoria. */

                star.style.setProperty(

                    "--shooting-length",

                    `${random(85, 155)}px`
                );

                star.style.setProperty(

                    "--shooting-x",

                    `${-distanceX}px`
                );

                star.style.setProperty(

                    "--shooting-y",

                    `${distanceY}px`
                );

                star.style.setProperty(

                    "--shooting-angle",

                    `${angle}deg`
                );

                star.style.setProperty(

                    "--shooting-duration",

                    `${random(10, 17)}s`
                );


                /* Evitar vuelos simultáneos. */

                star.style.animationDelay =
                    `${-7 - i * 4}s`;

                fragment.appendChild(star);
            }

            shootingContainer.appendChild(fragment);
        }


        /* =================================
           07. CREAR PÉTALOS DE GIRASOL
        ================================== */

        function createPetals() {

            if (!petalsContainer) return;

            petalsContainer.replaceChildren();

            const total = isMobile()

                ? farewellConfig.mobilePetals

                : farewellConfig.desktopPetals;

            const fragment =
                document.createDocumentFragment();

            for (let i = 0; i < total; i++) {

                const petal =
                    document.createElement("span");

                petal.className =
                    "farewell-petal";

                const size = random(5, 10);

                const rightSide =
                    Math.random() > .5;


                /* Mantener los pétalos
                   principalmente en los laterales. */

                petal.style.left = `${

                    rightSide

                        ? random(85, 98)

                        : random(2, 15)

                }%`;

                petal.style.top =
                    `${random(0, 35)}%`;

                petal.style.width =
                    `${size}px`;

                petal.style.height =
                    `${size * random(1.6, 2.1)}px`;


                /* Trayectoria suave. */

                petal.style.setProperty(

                    "--petal-drift",

                    `${random(-35, 35)}px`
                );

                petal.style.setProperty(

                    "--petal-distance",

                    `${Math.max(
                        400,
                        section.offsetHeight * .8
                    )}px`
                );

                petal.style.setProperty(

                    "--petal-duration",

                    `${random(14, 24)}s`
                );

                petal.style.animationDelay =
                    `${-random(0, 20)}s`;

                fragment.appendChild(petal);
            }

            petalsContainer.appendChild(fragment);
        }


        /* =================================
           08. CREAR LUCIÉRNAGAS
        ================================== */

        function createFireflies() {

            if (!firefliesContainer) return;

            firefliesContainer.replaceChildren();

            const total = isMobile()

                ? farewellConfig.mobileFireflies

                : farewellConfig.desktopFireflies;

            const fragment =
                document.createDocumentFragment();

            for (let i = 0; i < total; i++) {

                const firefly =
                    document.createElement("span");

                firefly.className =
                    "farewell-firefly";

                const size = random(2, 4);

                firefly.style.width =
                    `${size}px`;

                firefly.style.height =
                    `${size}px`;

                firefly.style.left =
                    `${random(2, 98)}%`;

                firefly.style.top =
                    `${random(25, 95)}%`;


                /* Movimiento independiente. */

                firefly.style.setProperty(

                    "--firefly-x",

                    `${random(-25, 25)}px`
                );

                firefly.style.setProperty(

                    "--firefly-y",

                    `${random(-35, -10)}px`
                );

                firefly.style.setProperty(

                    "--firefly-duration",

                    `${random(6, 14)}s`
                );

                firefly.style.animationDelay =
                    `${-random(0, 12)}s`;

                firefly.style.background =

                    i % 3 === 0

                        ? "#ffffff"

                        : "#fff0bd";

                fragment.appendChild(firefly);
            }

            firefliesContainer.appendChild(fragment);
        }


        /* =================================
           09. LIMPIEZA DE PARTÍCULAS
        ================================== */

        function clearAmbient() {

            starsContainer?.replaceChildren();

            shootingContainer?.replaceChildren();

            petalsContainer?.replaceChildren();

            firefliesContainer?.replaceChildren();

            ambientCreated = false;
        }


        /* =================================
           10. INICIALIZAR AMBIENTACIÓN
        ================================== */

        function initializeAmbient(force = false) {

            if (motionPreference.matches) {

                clearAmbient();

                return;
            }

            if (ambientCreated && !force) {

                return;
            }

            createStars();

            createShootingStars();

            createPetals();

            createFireflies();

            ambientCreated = true;
        }


        /* =================================
           11. CREAR POLVO DE ESTRELLAS
               PARA LA FIRMA
        ================================== */

        function createSignatureSpark(x, y) {

            if (

                !signatureParticles ||

                !canAnimate()

            ) return;

            const spark =
                document.createElement("span");

            spark.className =
                "farewell-signature-spark";

            spark.textContent =

                Math.random() > .75

                    ? "✧"

                    : "·";

            spark.style.left =
                `${x + random(-5, 5)}px`;

            spark.style.top =
                `${y + random(-6, 6)}px`;

            spark.style.fontSize =
                `${random(5, 13)}px`;

            spark.style.color =

                Math.random() > .5

                    ? "#ffffff"

                    : "#f5d58c";


            /* Trayectoria del destello. */

            spark.style.setProperty(

                "--signature-spark-x",

                `${random(-25, 25)}px`
            );

            spark.style.setProperty(

                "--signature-spark-y",

                `${random(-35, 25)}px`
            );

            spark.style.setProperty(

                "--signature-spark-rotation",

                `${random(-90, 90)}deg`
            );

            const duration =
                random(700, 1300);

            spark.style.setProperty(

                "--signature-spark-duration",

                `${duration}ms`
            );

            spark.addEventListener(

                "animationend",

                () => spark.remove(),

                { once: true }
            );


            /* Respaldo de limpieza. */

            setTimeout(

                () => spark.remove(),

                duration + 150
            );

            signatureParticles.appendChild(spark);
        }


        /* =================================
           12. POSICIONAR LA LUZ DE LA FIRMA
        ================================== */

        function getSignatureCoordinates(progress) {

            if (!signatureScene || !signatureText) {

                return { x: 0, y: 0 };
            }

            const sceneRect =
                signatureScene.getBoundingClientRect();

            const textRect =
                signatureText.getBoundingClientRect();

            const x =

                textRect.left -

                sceneRect.left +

                textRect.width * progress;

            const y =

                textRect.top -

                sceneRect.top +

                textRect.height * .54;

            return { x, y };
        }


        /* =================================
           13. FINALIZAR LA FIRMA
        ================================== */

        function finishSignature() {

            if (signatureFrame !== null) {

                cancelAnimationFrame(signatureFrame);

                signatureFrame = null;
            }

            clearTimeout(signatureDelayTimer);

            signatureDelayTimer = null;

            signatureStarted = true;

            signatureCompleted = true;

            section.classList.remove(
                "farewell-signature-writing"
            );

            section.classList.add(

                "farewell-signature-started",

                "farewell-signature-complete"
            );

            section.style.setProperty(

                "--signature-progress",

                "100%"
            );

            section.style.setProperty(

                "--signature-trail-offset",

                "0"
            );

            if (signatureLight) {

                signatureLight.style.opacity = "0";
            }
        }


        /* =================================
           14. REVELACIÓN LUMINOSA DE LA FIRMA
        ================================== */

        function animateSignature() {

            if (signatureCompleted) return;

            if (

                !signatureText ||

                !signatureScene ||

                !canAnimate()

            ) {

                finishSignature();

                return;
            }

            section.classList.add(

                "farewell-signature-started",

                "farewell-signature-writing"
            );

            let startTime = null;

            let emittedSparkles = 0;

            const duration =
                farewellConfig.signatureDuration;

            const trailDuration =
                farewellConfig.signatureTrailDuration;

            const trailStart =
                duration - 350;

            const totalDuration =
                trailStart + trailDuration;

            const sparkleTotal = isMobile()

                ? farewellConfig.mobileSignatureSparkles

                : farewellConfig.desktopSignatureSparkles;


            /* =================================
               ANIMACIÓN CUADRO POR CUADRO
            ================================== */

            function frame(timestamp) {

                if (!canAnimate()) {

                    finishSignature();

                    return;
                }

                if (startTime === null) {

                    startTime = timestamp;
                }

                const elapsed =
                    timestamp - startTime;


                /* Progreso de la firma. */

                const progress = Math.min(

                    elapsed / duration,

                    1
                );


                /* Revelación de izquierda a derecha. */

                section.style.setProperty(

                    "--signature-progress",

                    `${progress * 100}%`
                );


                /* Posición de la luz. */

                const position =
                    getSignatureCoordinates(progress);

                if (signatureLight) {

                    signatureLight.style.left =
                        `${position.x}px`;

                    signatureLight.style.top =
                        `${position.y}px`;

                    const fadeIn = Math.min(

                        progress * 15,

                        1
                    );

                    const fadeOut = Math.min(

                        (1 - progress) * 12,

                        1
                    );

                    signatureLight.style.opacity =

                        String(

                            Math.max(

                                0,

                                Math.min(fadeIn, fadeOut)
                            )
                        );
                }


                /* Partículas de polvo dorado. */

                const expectedSparkles = Math.floor(

                    progress * sparkleTotal
                );

                const newSparkles = Math.min(

                    expectedSparkles - emittedSparkles,

                    4
                );

                for (let i = 0; i < newSparkles; i++) {

                    createSignatureSpark(

                        position.x,

                        position.y
                    );
                }

                emittedSparkles =
                    expectedSparkles;


                /* =================================
                   DIBUJAR ESTELA DORADA
                ================================== */

                const trailProgress = Math.max(

                    0,

                    Math.min(

                        (elapsed - trailStart) /

                        trailDuration,

                        1
                    )
                );

                if (signaturePath) {

                    section.style.setProperty(

                        "--signature-trail-offset",

                        String(1 - trailProgress)
                    );
                }


                /* Continuar o finalizar. */

                if (elapsed < totalDuration) {

                    signatureFrame =
                        requestAnimationFrame(frame);

                } else {

                    finishSignature();
                }
            }

            signatureFrame =
                requestAnimationFrame(frame);
        }


        /* =================================
           15. ACTIVAR LA FIRMA UNA SOLA VEZ
        ================================== */

        function startSignature() {

            if (signatureStarted) return;

            signatureStarted = true;

            if (motionPreference.matches) {

                finishSignature();

                return;
            }

            signatureDelayTimer = setTimeout(

                animateSignature,

                farewellConfig.signatureDelay
            );
        }


        /* =================================
           16. VISIBILIDAD DE LA SECCIÓN
        ================================== */

        function updateVisibility() {

            const visible =

                sectionInView &&

                !document.hidden;

            section.classList.toggle(

                "farewell-in-view",

                visible
            );

            section.classList.toggle(

                "farewell-landscape-in-view",

                visible && landscapeInView
            );

            if (visible) {

                initializeAmbient();

                section.classList.add(
                    "farewell-awakened"
                );
            }
        }


        /* =================================
           17. MOSTRAR TODOS LOS ELEMENTOS

           Respaldo de accesibilidad.
        ================================== */

        function revealImmediately() {

            revealItems.forEach(item => {

                item.classList.add(
                    "farewell-visible"
                );
            });

            section.classList.add(

                "farewell-awakened",

                "farewell-landscape-ready"
            );

            finishSignature();
        }


        /* =================================
           18. OBSERVADORES DE DESPLAZAMIENTO
        ================================== */

        function initializeObservers() {

            if (!("IntersectionObserver" in window)) {

                sectionInView = true;

                landscapeInView = true;

                revealImmediately();

                updateVisibility();

                return;
            }


            /* =================================
               VISIBILIDAD GENERAL
            ================================== */

            const sectionObserver =
                new IntersectionObserver(

                    ([entry]) => {

                        sectionInView =
                            entry.isIntersecting;

                        updateVisibility();

                    },

                    {
                        threshold: 0
                    }
                );

            sectionObserver.observe(section);


            /* =================================
               REVELACIÓN INDIVIDUAL
            ================================== */

            const revealObserver =
                new IntersectionObserver(

                    (entries, observer) => {

                        entries.forEach(entry => {

                            if (!entry.isIntersecting) {

                                return;
                            }

                            entry.target.classList.add(
                                "farewell-visible"
                            );

                            observer.unobserve(
                                entry.target
                            );
                        });

                    },

                    {
                        threshold: .08
                    }
                );

            revealItems.forEach(item => {

                revealObserver.observe(item);
            });


            /* =================================
               ACTIVACIÓN DE LA FIRMA

               Esperar hasta que la firma
               realmente aparezca en pantalla.
            ================================== */

            if (signatureArea) {

                const signatureObserver =
                    new IntersectionObserver(

                        (entries, observer) => {

                            entries.forEach(entry => {

                                if (

                                    !entry.isIntersecting ||

                                    entry.intersectionRatio < .25

                                ) return;

                                signatureArea.classList.add(
                                    "farewell-visible"
                                );

                                startSignature();

                                observer.unobserve(
                                    entry.target
                                );
                            });

                        },

                        {
                            threshold: [0, .25]
                        }
                    );

                signatureObserver.observe(

                    signatureScene || signatureArea
                );

            } else {

                finishSignature();
            }


            /* =================================
               ACTIVACIÓN DE LOS GIRASOLES
            ================================== */

            if (landscape) {

                const landscapeObserver =
                    new IntersectionObserver(

                        ([entry]) => {

                            landscapeInView =
                                entry.isIntersecting;

                            if (landscapeInView) {

                                section.classList.add(
                                    "farewell-landscape-ready"
                                );
                            }

                            updateVisibility();

                        },

                        {
                            threshold: 0
                        }
                    );

                landscapeObserver.observe(landscape);
            }


            /* ESTADOS INICIALES */

            section.classList.add(
                "farewell-ready"
            );
        }


        /* =================================
           19. CAMBIOS DE TAMAÑO DE PANTALLA
        ================================== */

        window.addEventListener("resize", () => {

            clearTimeout(resizeTimer);

            resizeTimer = setTimeout(() => {

                const mobile = isMobile();

                if (mobile !== lastMobileState) {

                    lastMobileState = mobile;

                    ambientCreated = false;

                    if (

                        sectionInView &&

                        !document.hidden

                    ) {

                        initializeAmbient(true);
                    }

                } else {

                    /* Actualizar la distancia
                       de caída de los pétalos. */

                    petalsContainer

                        ?.querySelectorAll(".farewell-petal")

                        .forEach(petal => {

                            petal.style.setProperty(

                                "--petal-distance",

                                `${Math.max(
                                    400,
                                    section.offsetHeight * .8
                                )}px`
                            );
                        });
                }

            }, 250);

        });


        /* =================================
           20. CAMBIOS DE PESTAÑA
        ================================== */

        document.addEventListener(

            "visibilitychange",

            () => {

                if (document.hidden) {

                    signatureParticles
                        ?.replaceChildren();

                    /* Evitar que la firma quede
                       incompleta al cambiar de pestaña. */

                    if (

                        signatureStarted &&

                        !signatureCompleted

                    ) {

                        finishSignature();
                    }
                }

                updateVisibility();
            }
        );


        /* =================================
           21. MOVIMIENTO REDUCIDO
        ================================== */

        function handleMotionChange() {

            if (motionPreference.matches) {

                clearAmbient();

                signatureParticles
                    ?.replaceChildren();

                revealImmediately();

            } else if (sectionInView) {

                initializeAmbient(true);
            }
        }

        if (motionPreference.addEventListener) {

            motionPreference.addEventListener(

                "change",

                handleMotionChange
            );

        } else if (motionPreference.addListener) {

            motionPreference.addListener(
                handleMotionChange
            );
        }


        /* =================================
           22. INICIALIZACIÓN FINAL
        ================================== */

        initializeObservers();

        if (motionPreference.matches) {

            revealImmediately();
        }

    }


    /* Esperar a que el HTML esté disponible. */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initializeFarewell,

            { once: true }
        );

    } else {

        initializeFarewell();
    }

})();

/* =========================================
   FIN DE LA SECCIÓN 11

   HASTA QUE LAS ESTRELLAS NOS REÚNAN
========================================= */


/* =========================================
   SWEET SIXTEEN ALEXANDRA

   REPRODUCTOR MUSICAL PREMIUM GLOBAL
   GOLDEN HOUR - JVKE
========================================= */

(() => {

    "use strict";

    function initializePremiumMusic() {

        /* =================================
           01. ELEMENTOS PRINCIPALES
        ================================== */

        const player = document.getElementById(
            "premiumMusicPlayer"
        );

        const audio = document.getElementById(
            "backgroundMusic"
        );

        const invitation = document.getElementById(
            "invitation"
        );

        const welcome = document.getElementById(
            "bienvenida"
        );

        const oldMusicToggle = document.getElementById(
            "musicToggle"
        );

        if (!player || !audio) {

            console.warn(
                "Reproductor premium: no se encontró el reproductor o el audio."
            );

            return;
        }

        if (player.dataset.initialized === "true") {
            return;
        }


        /* =================================
           02. CONTROLES DEL REPRODUCTOR
        ================================== */

        const panel = player.querySelector(
            "#premiumMusicPanel"
        );

        const playButton = player.querySelector(
            "#premiumMusicPlay"
        );

        const miniPlayButton = player.querySelector(
            "#premiumMusicMiniPlay"
        );

        const expandButton = player.querySelector(
            "#premiumMusicExpand"
        );

        const restartButton = player.querySelector(
            "#premiumMusicRestart"
        );

        const muteButton = player.querySelector(
            "#premiumMusicMute"
        );

        const progressInput = player.querySelector(
            "#premiumMusicProgress"
        );

        const volumeInput = player.querySelector(
            "#premiumMusicVolume"
        );

        const volumeValue = player.querySelector(
            "#premiumMusicVolumeValue"
        );

        const currentTime = player.querySelector(
            "#premiumMusicCurrentTime"
        );

        const durationTime = player.querySelector(
            "#premiumMusicDuration"
        );

        const statusText = player.querySelector(
            "#premiumMusicStatus"
        );

        const expandedWave = player.querySelector(
            "#premiumMusicWave"
        );

        const miniWave = player.querySelector(
            "#premiumMusicMiniWave"
        );

        const particlesContainer = player.querySelector(
            "#musicPlayerParticles"
        );

        if (
            !panel ||
            !playButton ||
            !miniPlayButton ||
            !expandButton ||
            !progressInput ||
            !volumeInput
        ) {

            console.warn(
                "Reproductor premium: faltan controles en el HTML."
            );

            return;
        }

        player.dataset.initialized = "true";


        /* =================================
           03. CONFIGURACIÓN PERSONALIZABLE
        ================================== */

        const musicConfig = {

            // VOLUMEN INICIAL

            initialVolume: .70,

            // REPETIR CANCIÓN AUTOMÁTICAMENTE

            loop: true,

            // ONDAS MUSICALES

            desktopWaveBars: 48,

            mobileWaveBars: 42,

            miniWaveBars: 9,

            // DESTELLOS AL PRESIONAR

            desktopSparkles: 18,

            mobileSparkles: 12,

            // DURACIONES

            panelCloseDuration: 250,

            buttonFlashDuration: 650,

            // MENSAJES

            playingMessage: "Reproduciendo",

            pausedMessage: "Melodía en pausa",

            loadingMessage: "Cargando melodía...",

            readyMessage: "Nuestra canción",

            errorMessage: "Audio no disponible",

            blockedMessage: "Toca para reproducir"
        };


        /* =================================
           04. VARIABLES DE CONTROL
        ================================== */

        const motionPreference = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let expanded = false;

        let collapsing = false;

        let playerShown = false;

        let playPending = false;

        let buffering = false;

        let playbackBlocked = false;

        let volumeSupported = true;

        let previousVolume =
            musicConfig.initialVolume;

        let closeTimer = null;

        let resizeTimer = null;

        let showFrame = null;

        let lastMobileState =
            window.innerWidth <= 600;

        let savedVinylTime = null;

        const buttonTimers = new WeakMap();

        const random = (min, max) =>
            min + Math.random() * (max - min);

        const isMobile = () =>
            window.innerWidth <= 600;

        const canAnimate = () =>
            !motionPreference.matches &&
            !document.hidden;

        const clamp = (value, min, max) =>
            Math.max(min, Math.min(max, value));


        /* =================================
           05. CONFIGURAR AUDIO EXISTENTE
        ================================== */

        audio.loop = musicConfig.loop;

        audio.preload = "none";

        const targetVolume =
            audio.paused && audio.currentTime === 0
                ? musicConfig.initialVolume
                : audio.volume;

        try {

            audio.volume = targetVolume;

            volumeSupported =

                Math.abs(
                    audio.volume - targetVolume
                ) < .02;

        } catch (error) {

            volumeSupported = false;
        }

        if (audio.volume > 0) {

            previousVolume = audio.volume;
        }


        /* =================================
           06. COMPATIBILIDAD DEL VOLUMEN

           Algunos dispositivos móviles
           limitan el control por JavaScript.
        ================================== */

        function markVolumeLimited() {

            volumeSupported = false;

            player.classList.add(
                "music-volume-limited"
            );

            volumeInput.disabled = true;

            volumeInput.title =
                "Utiliza los botones de volumen de tu dispositivo";

            volumeInput.setAttribute(
                "aria-label",
                "Utiliza el volumen de tu dispositivo"
            );

            if (volumeValue) {

                volumeValue.textContent = "—";

                volumeValue.title =
                    "Volumen controlado desde el dispositivo";
            }
        }

        if (!volumeSupported) {

            markVolumeLimited();
        }


        /* =================================
           07. FORMATO DEL TIEMPO

           Ejemplo: 75 segundos = 1:15
        ================================== */

        function formatTime(seconds) {

            if (!Number.isFinite(seconds)) {

                return "--:--";
            }

            const totalSeconds =
                Math.max(0, Math.floor(seconds));

            const minutes =
                Math.floor(totalSeconds / 60);

            const remainingSeconds =
                totalSeconds % 60;

            return `${minutes}:${
                String(remainingSeconds)
                    .padStart(2, "0")
            }`;
        }


        /* =================================
           08. ACTUALIZAR BARRAS DORADAS
        ================================== */

        function updateRangeFill(input, percentage) {

            if (!input) return;

            const value = clamp(

                Number(percentage) || 0,

                0,

                100
            );

            input.style.setProperty(

                "--music-range-progress",

                `${value}%`
            );
        }


        /* =================================
           09. ACTUALIZAR PROGRESO REAL
        ================================== */

        function updateProgress() {

            const duration = audio.duration;

            const elapsed = audio.currentTime || 0;

            const validDuration =

                Number.isFinite(duration) &&

                duration > 0;

            if (currentTime) {

                currentTime.textContent =
                    formatTime(elapsed);
            }

            if (durationTime) {

                durationTime.textContent =

                    validDuration

                        ? formatTime(duration)

                        : "--:--";
            }

            progressInput.disabled =
                !validDuration;

            if (!validDuration) {

                progressInput.value = 0;

                updateRangeFill(
                    progressInput,
                    0
                );

                return;
            }

            const percentage = clamp(

                elapsed / duration * 100,

                0,

                100
            );

            progressInput.value =
                Math.round(percentage * 10);

            progressInput.setAttribute(

                "aria-valuetext",

                `${formatTime(elapsed)} de ${
                    formatTime(duration)
                }`
            );

            updateRangeFill(

                progressInput,

                percentage
            );
        }


        /* =================================
           10. ACTUALIZAR ESTADO DEL VOLUMEN
        ================================== */

        function updateVolume() {

            const muted =

                audio.muted ||

                audio.volume === 0;

            player.classList.toggle(

                "music-muted",

                muted
            );

            if (muteButton) {

                muteButton.setAttribute(

                    "aria-pressed",

                    String(muted)
                );

                muteButton.setAttribute(

                    "aria-label",

                    muted

                        ? "Activar sonido"

                        : "Silenciar música"
                );

                muteButton.title =

                    muted

                        ? "Activar sonido"

                        : "Silenciar música";
            }

            const volume = audio.muted

                ? 0

                : Math.round(audio.volume * 100);

            if (volumeSupported) {

                volumeInput.value = volume;

                if (volumeValue) {

                    volumeValue.textContent =
                        `${volume}%`;
                }

                updateRangeFill(

                    volumeInput,

                    volume
                );
            }

            if (!audio.muted && audio.volume > 0) {

                previousVolume = audio.volume;
            }
        }


        /* =================================
           11. ESTADO REAL DE REPRODUCCIÓN

           Sincroniza ambos botones,
           las ondas y el disco.
        ================================== */

        function updatePlaybackState() {

            const isPlaying =

                !audio.paused &&

                !audio.ended &&

                !audio.error;

            const isAnimating =

                isPlaying &&

                !buffering;

            player.classList.toggle(

                "music-playing",

                isPlaying
            );

            player.classList.toggle(

                "music-buffering",

                buffering && isPlaying
            );

            player.classList.toggle(

                "music-audio-error",

                Boolean(audio.error)
            );

            const label = isPlaying

                ? "Pausar música"

                : "Reproducir música";

            [playButton, miniPlayButton]

                .forEach(button => {

                    button.setAttribute(

                        "aria-label",

                        label
                    );

                    button.title = label;
                });

            if (statusText) {

                let message =
                    musicConfig.readyMessage;

                if (audio.error) {

                    message =
                        musicConfig.errorMessage;

                } else if (playbackBlocked) {

                    message =
                        musicConfig.blockedMessage;

                } else if (buffering && isPlaying) {

                    message =
                        musicConfig.loadingMessage;

                } else if (isAnimating) {

                    message =
                        musicConfig.playingMessage;

                } else if (audio.currentTime > 0) {

                    message =
                        musicConfig.pausedMessage;
                }

                if (statusText.textContent !== message) {

                    statusText.textContent = message;
                }
            }

            updateVolume();
        }


        /* =================================
           12. GENERAR ONDAS MUSICALES
        ================================== */

        function createWave(container, total, compact) {

            if (!container) return;

            container.replaceChildren();

            const fragment =
                document.createDocumentFragment();

            for (let i = 0; i < total; i++) {

                const bar =
                    document.createElement("span");

                bar.className = "music-wave-bar";

                const envelope =

                    .55 +

                    .45 * Math.sin(
                        Math.PI * (i + .5) / total
                    );

                const height =

                    random(

                        compact ? 7 : 10,

                        compact ? 25 : 42

                    ) * envelope;

                bar.style.setProperty(

                    "--wave-height",

                    `${height}px`
                );

                bar.style.setProperty(

                    "--wave-duration",

                    `${random(.6, 1.5)}s`
                );

                bar.style.setProperty(

                    "--wave-delay",

                    `${-random(0, 2)}s`
                );

                fragment.appendChild(bar);
            }

            container.appendChild(fragment);
        }


        function initializeWaves() {

            createWave(

                expandedWave,

                isMobile()

                    ? musicConfig.mobileWaveBars

                    : musicConfig.desktopWaveBars,

                false
            );

            createWave(

                miniWave,

                musicConfig.miniWaveBars,

                true
            );
        }


        /* =================================
           13. DESTELLOS INTERACTIVOS

           Se generan alrededor del botón
           que acaba de presionarse.
        ================================== */

        function createMusicSparkles(button) {

            if (
                !button ||
                !particlesContainer ||
                !canAnimate()
            ) return;

            const total = isMobile()

                ? musicConfig.mobileSparkles

                : musicConfig.desktopSparkles;

            const buttonRect =
                button.getBoundingClientRect();

            const containerRect =
                particlesContainer.getBoundingClientRect();

            const centerX =

                buttonRect.left -

                containerRect.left +

                buttonRect.width / 2;

            const centerY =

                buttonRect.top -

                containerRect.top +

                buttonRect.height / 2;

            const fragment =
                document.createDocumentFragment();

            for (let i = 0; i < total; i++) {

                const spark =
                    document.createElement("span");

                spark.className =
                    "music-player-spark";

                spark.textContent =

                    i % 4 === 0

                        ? "✦"

                        : i % 3 === 0

                            ? "✧"

                            : "·";

                const angle =

                    i / total * Math.PI * 2 +

                    random(-.2, .2);

                const distance =
                    random(20, 65);

                spark.style.left =
                    `${centerX}px`;

                spark.style.top =
                    `${centerY}px`;

                spark.style.fontSize =
                    `${random(5, 13)}px`;

                spark.style.color =

                    i % 2 === 0

                        ? "#ffffff"

                        : "#f5d58c";

                spark.style.setProperty(

                    "--music-spark-x",

                    `${Math.cos(angle) * distance}px`
                );

                spark.style.setProperty(

                    "--music-spark-y",

                    `${Math.sin(angle) * distance}px`
                );

                spark.style.setProperty(

                    "--music-spark-rotation",

                    `${random(-120, 120)}deg`
                );

                const duration =
                    random(650, 1100);

                spark.style.setProperty(

                    "--music-spark-duration",

                    `${duration}ms`
                );

                spark.addEventListener(

                    "animationend",

                    () => spark.remove(),

                    { once: true }
                );

                setTimeout(

                    () => spark.remove(),

                    duration + 150
                );

                fragment.appendChild(spark);
            }

            particlesContainer.appendChild(fragment);
        }


        /* =================================
           14. ANIMACIÓN DE LOS CONTROLES
        ================================== */

        function animateControl(button) {

            if (!button || !canAnimate()) return;

            clearTimeout(
                buttonTimers.get(button)
            );

            button.classList.remove(
                "music-is-pressed"
            );

            void button.offsetWidth;

            button.classList.add(
                "music-is-pressed"
            );

            createMusicSparkles(button);

            const timer = setTimeout(() => {

                button.classList.remove(
                    "music-is-pressed"
                );

            }, musicConfig.buttonFlashDuration);

            buttonTimers.set(button, timer);
        }


        /* =================================
           15. REPRODUCIR Y PAUSAR

           Utiliza el audio original.
        ================================== */

        async function togglePlayback(button) {

            if (playPending) return;

            animateControl(button);

            if (!audio.paused && !audio.ended) {

                audio.pause();

                buffering = false;

                updatePlaybackState();

                return;
            }

            playPending = true;

            playbackBlocked = false;

            playButton.disabled = true;

            miniPlayButton.disabled = true;

            try {

                if (audio.ended) {

                    audio.currentTime = 0;
                }

                await audio.play();

                playbackBlocked = false;

            } catch (error) {

                playbackBlocked = !audio.error;

                console.warn(

                    "No fue posible reproducir el audio:",

                    error
                );

            } finally {

                playPending = false;

                playButton.disabled = false;

                miniPlayButton.disabled = false;

                updatePlaybackState();
            }
        }


        /* =================================
           16. REINICIAR LA CANCIÓN

           Conserva el estado actual:
           si estaba pausada, sigue pausada.
        ================================== */

        function restartMusic() {

            animateControl(restartButton);

            try {

                if (

                    Number.isFinite(audio.duration) &&

                    audio.duration > 0

                ) {

                    audio.currentTime = 0;
                }

            } catch (error) {

                console.warn(

                    "No se pudo reiniciar la canción.",

                    error
                );
            }

            updateProgress();
        }


        /* =================================
           17. SILENCIAR Y ACTIVAR SONIDO
        ================================== */

        function toggleMute() {

            animateControl(muteButton);

            const muted =

                audio.muted ||

                audio.volume === 0;

            if (muted) {

                if (

                    audio.volume === 0 &&

                    volumeSupported

                ) {

                    try {

                        audio.volume =

                            previousVolume ||

                            musicConfig.initialVolume;

                    } catch (error) {

                        markVolumeLimited();
                    }
                }

                audio.muted = false;

            } else {

                if (audio.volume > 0) {

                    previousVolume =
                        audio.volume;
                }

                audio.muted = true;
            }

            updateVolume();
        }


        /* =================================
           18. CONTROLAR EL VOLUMEN
        ================================== */

        function changeVolume() {

            if (!volumeSupported) return;

            const requestedVolume = clamp(

                Number(volumeInput.value) / 100,

                0,

                1
            );

            try {

                audio.volume = requestedVolume;

                if (

                    Math.abs(

                        audio.volume -

                        requestedVolume

                    ) > .02

                ) {

                    markVolumeLimited();

                    return;
                }

                audio.muted =
                    requestedVolume === 0;

                if (requestedVolume > 0) {

                    previousVolume =
                        requestedVolume;
                }

            } catch (error) {

                markVolumeLimited();
            }

            updateVolume();
        }


        /* =================================
           19. AVANZAR O RETROCEDER
               EN LA CANCIÓN
        ================================== */

        function seekMusic() {

            if (

                !Number.isFinite(audio.duration) ||

                audio.duration <= 0

            ) return;

            const percentage =

                Number(progressInput.value) / 1000;

            try {

                audio.currentTime = clamp(

                    percentage * audio.duration,

                    0,

                    audio.duration
                );

            } catch (error) {

                console.warn(

                    "No se pudo cambiar la posición del audio.",

                    error
                );
            }

            updateProgress();
        }


        /* =================================
           20. CONSERVAR POSICIÓN DEL VINILO

           Evita que el disco vuelva a su
           posición inicial al expandir.
        ================================== */

        function getVinylAnimation() {

            const vinyl = player.querySelector(
                ".music-vinyl"
            );

            if (
                !vinyl ||
                typeof vinyl.getAnimations !== "function"
            ) {

                return null;
            }

            return vinyl.getAnimations().find(

                animation =>

                    animation.animationName ===
                    "premiumVinylRotation"

            ) || null;
        }


        function saveVinylPosition() {

            const animation =
                getVinylAnimation();

            if (

                animation &&

                typeof animation.currentTime === "number"

            ) {

                savedVinylTime =
                    animation.currentTime;
            }
        }


        function restoreVinylPosition() {

            if (savedVinylTime === null) return;

            const animation =
                getVinylAnimation();

            if (animation) {

                animation.currentTime =
                    savedVinylTime;
            }
        }


        /* =================================
           21. EXPANDIR REPRODUCTOR
        ================================== */

        function expandPlayer() {

            if (expanded || collapsing) return;

            clearTimeout(closeTimer);

            expanded = true;

            panel.hidden = false;

            player.classList.remove(
                "music-collapsing"
            );

            player.classList.add(
                "music-expanded"
            );

            expandButton.setAttribute(

                "aria-expanded",

                "true"
            );

            expandButton.setAttribute(

                "aria-label",

                "Minimizar reproductor"
            );

            expandButton.title =
                "Minimizar reproductor";

            updateProgress();

            updateVolume();

            // Restaurar la posición del disco.

            void panel.offsetWidth;

            restoreVinylPosition();

            animateControl(expandButton);
        }


        /* =================================
           22. FINALIZAR MINIMIZACIÓN
        ================================== */

        function finishCollapse() {

            clearTimeout(closeTimer);

            saveVinylPosition();

            panel.hidden = true;

            panel.inert = false;

            player.classList.remove(

                "music-expanded",

                "music-collapsing"
            );

            expanded = false;

            collapsing = false;

            expandButton.setAttribute(

                "aria-expanded",

                "false"
            );

            expandButton.setAttribute(

                "aria-label",

                "Expandir reproductor"
            );

            expandButton.title =
                "Expandir reproductor";
        }


        /* =================================
           23. MINIMIZAR REPRODUCTOR
        ================================== */

        function collapsePlayer() {

            if (!expanded || collapsing) return;

            collapsing = true;

            if (panel.contains(document.activeElement)) {

                expandButton.focus({
                    preventScroll: true
                });
            }

            panel.inert = true;

            if (!canAnimate()) {

                finishCollapse();

                return;
            }

            player.classList.add(
                "music-collapsing"
            );

            animateControl(expandButton);

            closeTimer = setTimeout(

                finishCollapse,

                musicConfig.panelCloseDuration
            );
        }


        function togglePanel() {

            if (collapsing) return;

            if (expanded) {

                collapsePlayer();

            } else {

                expandPlayer();
            }
        }


        /* =================================
           24. MOSTRAR EL REPRODUCTOR

           Aparece minimizado una vez
           que se abre la invitación.
        ================================== */

        function showPremiumPlayer() {

            if (playerShown) return;

            playerShown = true;

            player.hidden = false;

            panel.hidden = true;

            player.classList.remove(
                "music-expanded"
            );

            player.classList.add(
                "music-visible"
            );

            if (oldMusicToggle) {

                oldMusicToggle.hidden = true;
            }

            initializeWaves();

            updateProgress();

            updateVolume();

            updatePlaybackState();
        }


        /* =================================
           25. DETECTAR LA APERTURA
               DE LA INVITACIÓN

           No reemplaza showInvitation().
           No vuelve a iniciar la canción.
        ================================== */

        function invitationIsOpen() {

            if (!invitation) {

                return Boolean(

                    welcome &&

                    welcome.hidden
                );
            }

            const invitationVisible =

                !invitation.hidden &&

                getComputedStyle(invitation)
                    .display !== "none";

            const welcomeFinished =

                !welcome ||

                welcome.hidden ||

                getComputedStyle(welcome)
                    .display === "none";

            return (

                invitationVisible &&

                welcomeFinished
            );
        }


        function checkInvitationOpening() {

            if (playerShown) return;

            if (!invitationIsOpen()) return;

            if (showFrame !== null) return;

            // Esperar a que se actualice
            // visualmente la invitación.

            showFrame = requestAnimationFrame(() => {

                showFrame = requestAnimationFrame(() => {

                    showFrame = null;

                    if (!invitationIsOpen()) return;

                    showPremiumPlayer();
                });
            });
        }


        /* OBSERVAR LOS CAMBIOS DE BIENVENIDA */

        if ("MutationObserver" in window) {

            const invitationObserver =
                new MutationObserver(

                    checkInvitationOpening
                );

            const observerOptions = {

                attributes: true,

                attributeFilter: [

                    "hidden",

                    "class",

                    "style"
                ]
            };

            if (invitation) {

                invitationObserver.observe(

                    invitation,

                    observerOptions
                );
            }

            if (welcome) {

                invitationObserver.observe(

                    welcome,

                    observerOptions
                );
            }
        }


        /* =================================
           26. EVENTOS DE LOS CONTROLES
        ================================== */

        playButton.addEventListener(

            "click",

            () => togglePlayback(playButton)
        );

        miniPlayButton.addEventListener(

            "click",

            () => togglePlayback(miniPlayButton)
        );

        expandButton.addEventListener(

            "click",

            togglePanel
        );

        restartButton?.addEventListener(

            "click",

            restartMusic
        );

        muteButton?.addEventListener(

            "click",

            toggleMute
        );

        volumeInput.addEventListener(

            "input",

            changeVolume
        );

        progressInput.addEventListener(

            "input",

            seekMusic
        );


        /* =================================
           27. EVENTOS REALES DEL AUDIO

           La interfaz responde a cambios
           del reproductor y del sistema.
        ================================== */

        audio.addEventListener("play", () => {

            playbackBlocked = false;

            updatePlaybackState();

            checkInvitationOpening();
        });

        audio.addEventListener("playing", () => {

            buffering = false;

            playbackBlocked = false;

            updatePlaybackState();
        });

        audio.addEventListener("pause", () => {

            buffering = false;

            updatePlaybackState();
        });

        audio.addEventListener("waiting", () => {

            buffering = !audio.paused;

            updatePlaybackState();
        });

        audio.addEventListener("canplay", () => {

            buffering = false;

            updatePlaybackState();
        });

        audio.addEventListener("ended", () => {

            buffering = false;

            updatePlaybackState();

            updateProgress();
        });

        audio.addEventListener(

            "timeupdate",

            updateProgress
        );

        audio.addEventListener(

            "loadedmetadata",

            updateProgress
        );

        audio.addEventListener(

            "durationchange",

            updateProgress
        );

        audio.addEventListener(

            "volumechange",

            updateVolume
        );

        audio.addEventListener("seeked", () => {

            buffering = false;

            updateProgress();

            updatePlaybackState();
        });

        audio.addEventListener("error", () => {

            buffering = false;

            updatePlaybackState();

            updateProgress();

            console.warn(

                "No se pudo cargar el MP3.",

                audio.error
            );
        });


        /* =================================
           28. CERRAR AL PRESIONAR ESCAPE
        ================================== */

        document.addEventListener("keydown", event => {

            if (

                event.key === "Escape" &&

                expanded &&

                player.contains(document.activeElement)

            ) {

                event.preventDefault();

                collapsePlayer();

                expandButton.focus({
                    preventScroll: true
                });
            }
        });


        /* =================================
           29. MINIMIZAR AL TOCAR FUERA

           No impide interactuar con las
           demás secciones de la invitación.
        ================================== */

        document.addEventListener(

            "pointerdown",

            event => {

                if (

                    expanded &&

                    !player.contains(event.target)

                ) {

                    collapsePlayer();
                }
            }
        );


        /* =================================
           30. ADAPTACIÓN A PANTALLAS
        ================================== */

        window.addEventListener("resize", () => {

            clearTimeout(resizeTimer);

            resizeTimer = setTimeout(() => {

                const mobile = isMobile();

                if (mobile === lastMobileState) {
                    return;
                }

                lastMobileState = mobile;

                if (playerShown) {

                    initializeWaves();
                }

            }, 250);
        });


        /* =================================
           31. VISIBILIDAD DE LA PESTAÑA

           Pausa las animaciones visuales,
           no la música.
        ================================== */

        function updateTabVisibility() {

            player.classList.toggle(

                "music-tab-hidden",

                document.hidden
            );

            if (document.hidden) {

                particlesContainer?.replaceChildren();

                if (collapsing) {

                    finishCollapse();
                }
            }

            updatePlaybackState();

            updateProgress();
        }

        document.addEventListener(

            "visibilitychange",

            updateTabVisibility
        );


        /* =================================
           32. MOVIMIENTO REDUCIDO
        ================================== */

        function handleMotionChange() {

            if (motionPreference.matches) {

                particlesContainer?.replaceChildren();

                if (collapsing) {

                    finishCollapse();
                }
            }
        }

        if (motionPreference.addEventListener) {

            motionPreference.addEventListener(

                "change",

                handleMotionChange
            );

        } else if (motionPreference.addListener) {

            motionPreference.addListener(
                handleMotionChange
            );
        }


        /* =================================
           33. INICIALIZACIÓN FINAL
        ================================== */

        player.hidden = true;

        panel.hidden = true;

        expandButton.setAttribute(

            "aria-expanded",

            "false"
        );

        updateProgress();

        updateVolume();

        updatePlaybackState();

        updateTabVisibility();

        checkInvitationOpening();

    }


    /* =====================================
       ESPERAR A QUE EL HTML ESTÉ DISPONIBLE
    ====================================== */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initializePremiumMusic,

            { once: true }
        );

    } else {

        initializePremiumMusic();
    }

})();


/* =========================================
   FIN DEL REPRODUCTOR MUSICAL PREMIUM

   SWEET SIXTEEN ALEXANDRA
========================================= */
/* OPTIMIZACIÓN GLOBAL: preservar animaciones, pausar lejos de pantalla. */
(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = document.querySelectorAll("#bienvenida, #invitation > section");
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            entry.target.classList.toggle("performance-offscreen", !entry.isIntersecting);
        }
    }, { rootMargin: "180px 0px", threshold: 0 });
    sections.forEach(section => observer.observe(section));
})();
