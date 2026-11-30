
export type LegalDocId = "conditions" | "regles" | "confidentialite";

export type LegalDocument = {
  id: LegalDocId;
  title: string;
  version: string;
  readTime: string;
  sections: { heading: string; body: string }[];
};

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: "conditions",
    title: "Conditions d’utilisation",
    version: "1.0",
    readTime: "3 min de lecture",
    sections: [
      {
        heading: "1. Objet",
        body: "BomaNews est une plateforme d’information et de visibilité dédiée à la ville de Boma. Elle rassemble les annonces officielles, les radios, les églises, les artistes, les commerçants et les prestataires de services de la ville.",
      },
      {
        heading: "2. Accès gratuit pour les habitants",
        body: "La consultation de BomaNews est gratuite pour les habitants. Vous pouvez parcourir les rubriques, regarder les vidéos, partager, commenter et suivre les prestataires qui vous intéressent.",
      },
      {
        heading: "3. Votre compte",
        body: "Vous êtes responsable de la confidentialité de votre mot de passe et des actions réalisées depuis votre compte. Les informations fournies à l’inscription doivent être exactes.",
      },
      {
        heading: "4. Comportement attendu",
        body: "Vous vous engagez à utiliser la plateforme avec respect. Les commentaires injurieux, mensongers ou choquants peuvent être masqués et le compte concerné suspendu.",
      },
      {
        heading: "5. Évolution du service",
        body: "BomaNews peut faire évoluer ses fonctionnalités et ces conditions. Vous serez informé de tout changement important.",
      },
    ],
  },
  {
    id: "regles",
    title: "Règles de la communauté et de publication",
    version: "1.0",
    readTime: "3 min de lecture",
    sections: [
      {
        heading: "1. Respect et sécurité",
        body: "Pas d’insultes, de harcèlement, de discours de haine ni d’appel à la violence. Chacun doit pouvoir s’exprimer dans le respect des autres habitants.",
      },
      {
        heading: "2. Information fiable",
        body: "Ne partagez pas d’informations que vous savez fausses ou douteuses. BomaNews veut rester un lieu officiel, organisé et fiable pour l’information de la ville.",
      },
      {
        heading: "3. Signalement",
        body: "Si vous voyez un contenu douteux ou choquant, utilisez le bouton de signalement. L’équipe de modération examine chaque signalement.",
      },
      {
        heading: "4. Publications des prestataires",
        body: "Les prestataires publient uniquement des informations exactes au nom de leur institution, radio, église ou commerce. Le badge vérifié peut être retiré en cas d’abus.",
      },
    ],
  },
  {
    id: "confidentialite",
    title: "Politique de confidentialité",
    version: "1.0",
    readTime: "3 min de lecture",
    sections: [
      {
        heading: "1. Données collectées",
        body: "Nous collectons votre téléphone ou e-mail, votre nom affiché, votre quartier, vos centres d’intérêt et, si vous l’ajoutez, votre photo de profil.",
      },
      {
        heading: "2. Utilisation",
        body: "Ces données servent à créer votre compte, personnaliser votre fil et assurer la sécurité de la plateforme. Votre nom affiché et votre photo peuvent être visibles des autres habitants.",
      },
      {
        heading: "3. Partage",
        body: "Nous ne vendons pas vos données personnelles. Elles ne sont partagées qu’avec les services techniques nécessaires au fonctionnement de BomaNews.",
      },
      {
        heading: "4. Vos droits",
        body: "Vous pouvez modifier vos informations depuis votre profil et demander la suppression de votre compte à tout moment.",
      },
      {
        heading: "5. Communications",
        body: "Les communications sur les nouveautés de BomaNews sont facultatives. Vous pouvez les refuser ou vous en désinscrire à tout moment.",
      },
    ],
  },
];
