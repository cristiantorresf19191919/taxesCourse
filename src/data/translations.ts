export const translations = {
    en: {
        hero: {
            badge: "IRS Link & Learn Training Reimagined",
            titleStart: "Become a",
            titleHighlight: "Tax Expert",
            description: "Master the tax code from Zero to Hero. Join the elite community of certified VITA/TCE volunteers with our gamified learning platform.",
            startBtn: "Start Your Journey",
            exploreBtn: "Explore Curriculum"
        },
        tracker: {
            levelLabel: "Tax Hero Level",
            nextRank: "Next Rank"
        },
        home: {
            journeyTitle: "Your Journey to Tax Mastery",
            journeyDesc: "Complete the workouts to level up from a Beginner to a Certified Tax Pro.",
            pub4491Link: "Read Publication 4491",
            pub4491LinkDesc: "VITA/TCE Training Guide — volunteer standards, certification & more",
            pub4012Link: "Read Publication 4012",
            pub4012LinkDesc: "VITA/TCE Tax Year Reference Guide — job aids, scope of service & more"
        },
        footer: {
            desc: "Master the tax code from Zero to Hero. An interactive, gamified platform for VITA/TCE certification.",
            madeWith: "Made with",
            by: "by",
            for: "for the Community",
            privacy: "Privacy Policy",
            terms: "Terms of Service",
            contact: "Contact",
            pub4491: "Publication 4491",
            glossary: "Glossary"
        },
        levelMap: {
            basic: "Basic",
            advanced: "Advanced",
            military: "Military",
            international: "International",
            training: "Training",
            master: "Master the",
            concepts: "tax concepts",
            masterBasic: "Master the basic tax concepts",
            masterAdvanced: "Master the advanced tax concepts",
            masterMilitary: "Master the military tax concepts",
            masterInternational: "Master the international tax concepts",
            ready: "Ready to start",
            completed: "Completed",
            workout: "Workout"
        },
        workout: {
            backToMap: "Back to Map",
            completed: "Completed",
            completeAndClaim: "Complete Workout & Claim XP",
            continue: "Continue",
            moduleNotFound: "Module not found",
            contentEnFallback: "Spanish content is not yet available for this lesson. Showing English."
        },
        accessDenied: {
            title: "Access Denied",
            message: "You need to complete the previous modules to unlock this training. Keep going, Tax Hero!",
            returnToMap: "Return to Map"
        },
        guide: {
            backToPub: "Publication 4012",
            contents: "Contents",
            loadingGuide: "Loading guide…",
            couldNotLoad: "Could not load guide:",
            guideContent: "Guide content",
            selectTopic: "Select a topic from the sidebar."
        }
    },
    es: {
        hero: {
            badge: "Entrenamiento IRS Link & Learn Reinventado",
            titleStart: "Conviértete en un",
            titleHighlight: "Experto Fiscal",
            description: "Domina el código fiscal de Cero a Héroe. Únete a la comunidad élite de voluntarios certificados VITA/TCE con nuestra plataforma de aprendizaje gamificada.",
            startBtn: "Comienza tu Viaje",
            exploreBtn: "Explorar Currículo"
        },
        tracker: {
            levelLabel: "Nivel Tax Hero",
            nextRank: "Siguiente Rango"
        },
        home: {
            journeyTitle: "Tu Viaje hacia la Maestría Fiscal",
            journeyDesc: "Completa los ejercicios para subir de nivel desde Principiante hasta Profesional de Impuestos Certificado.",
            pub4491Link: "Leer Publication 4491",
            pub4491LinkDesc: "Guía de Capacitación VITA/TCE — normas del voluntariado, certificación y más",
            pub4012Link: "Leer Publication 4012",
            pub4012LinkDesc: "Guía de Referencia del Año Fiscal VITA/TCE — ayudas de trabajo, alcance del servicio y más"
        },
        footer: {
            desc: "Domina el código fiscal de Cero a Héroe. Una plataforma interactiva y gamificada para la certificación VITA/TCE.",
            madeWith: "Hecho con",
            by: "por",
            for: "para la Comunidad",
            privacy: "Política de Privacidad",
            terms: "Términos de Servicio",
            contact: "Contacto",
            pub4491: "Publication 4491",
            glossary: "Glosario"
        },
        levelMap: {
            basic: "Básico",
            advanced: "Avanzado",
            military: "Militar",
            international: "Internacional",
            training: "Entrenamiento",
            master: "Domina los",
            concepts: "conceptos fiscales",
            masterBasic: "Domina los conceptos fiscales básicos",
            masterAdvanced: "Domina los conceptos fiscales avanzados",
            masterMilitary: "Domina los conceptos fiscales militares",
            masterInternational: "Domina los conceptos fiscales internacionales",
            ready: "Listo para empezar",
            completed: "Completado",
            workout: "Entrenamiento"
        },
        workout: {
            backToMap: "Volver al Mapa",
            completed: "Completado",
            completeAndClaim: "Completar Entrenamiento y Reclamar XP",
            continue: "Continuar",
            moduleNotFound: "Módulo no encontrado",
            contentEnFallback: "El contenido en español no está disponible aún para esta lección. Se muestra en inglés."
        },
        accessDenied: {
            title: "Acceso Denegado",
            message: "Debes completar los módulos anteriores para desbloquear esta formación. ¡Sigue así, Tax Hero!",
            returnToMap: "Volver al Mapa"
        },
        guide: {
            backToPub: "Publication 4012",
            contents: "Contenido",
            loadingGuide: "Cargando guía…",
            couldNotLoad: "No se pudo cargar la guía:",
            guideContent: "Contenido de la guía",
            selectTopic: "Selecciona un tema de la barra lateral."
        }
    }
};

export type Language = keyof typeof translations;
