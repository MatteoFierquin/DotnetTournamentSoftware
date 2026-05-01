import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  fr: {
    translation: {
      appName: "Tournoi Esport",
      auth: {
        loginTitle: "Connexion",
        registerTitle: "Creer un compte",
        email: "Email",
        username: "Nom d'utilisateur",
        password: "Mot de passe",
        validation: {
          emailRequired: "L'email est requis",
          emailInvalid: "Veuillez entrer un email valide",
          usernameRequired: "Le nom d'utilisateur est requis",
          usernameMin:
            "Le nom d'utilisateur doit contenir au moins 3 caracteres",
          passwordRequired: "Le mot de passe est requis",
          passwordMin: "Le mot de passe doit contenir au moins 6 caracteres",
        },
        loginCta: "Se connecter",
        registerCta: "S'inscrire",
        noAccount: "Pas encore de compte ?",
        hasAccount: "Vous avez deja un compte ?",
        goRegister: "Inscription",
        goLogin: "Connexion",
        loginSuccess: "Connexion reussie",
        registerSuccess: "Inscription reussie",
        genericError: "Une erreur est survenue",
      },
      dashboard: {
        title: "Espace prive",
        subtitle: "Vous etes connecte.",
        role: "Role",
        logout: "Se deconnecter",
      },
    },
  },
};

void i18n.use(initReactI18next).init({
  resources,
  lng: "fr",
  fallbackLng: "fr",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
