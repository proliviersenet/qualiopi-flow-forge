import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";

// Page publique « Référentiel Qualiopi » — mise à jour du 02/01/2027 :
// référentiel national qualité V10 (décret n° 2026-728 du 1er août 2026,
// guide de lecture V10 du 30/10/2026), 7 critères et 33 indicateurs, applicable
// à tout audit réalisé depuis le 1er novembre 2026.

const criteres = [
  { num: "1", titre: "Information du public", indicateurs: "Indicateurs 1 à 3", desc: "Information accessible et détaillée sur les prestations, les délais d'accès et les résultats obtenus, sans mention trompeuse." },
  { num: "2", titre: "Objectifs et adaptation lors de la conception", indicateurs: "Indicateurs 4 à 8", desc: "Analyse du besoin, objectifs opérationnels et évaluables, contenus adaptés, positionnement à l'entrée." },
  { num: "3", titre: "Adaptation lors de la mise en œuvre", indicateurs: "Indicateurs 9 à 16", desc: "Information des bénéficiaires, accompagnement et suivi, évaluation de l'atteinte des objectifs, prévention des abandons et des violences." },
  { num: "4", titre: "Moyens pédagogiques, techniques et d'encadrement", indicateurs: "Indicateurs 17 à 20", desc: "Moyens humains et techniques adaptés, coordination des intervenants, ressources pédagogiques et suivi du distanciel." },
  { num: "5", titre: "Qualification et compétences des personnels", indicateurs: "Indicateurs 21 et 22", desc: "Compétences des intervenants définies et vérifiées, développement de leurs compétences." },
  { num: "6", titre: "Inscription dans l'environnement professionnel", indicateurs: "Indicateurs 23 à 29", desc: "Veilles légale, métiers et pédagogique, réseau handicap, sous-traitance encadrée par contrat écrit." },
  { num: "7", titre: "Appréciations et réclamations", indicateurs: "Indicateurs 30 à 33", desc: "Recueil des appréciations, traitement des réclamations, amélioration continue et analyse des risques." },
];

const nouveautes = [
  "Aucune mention trompeuse dans votre communication, et des indicateurs de résultats qui précisent leur mode de calcul (indicateurs 1 à 3).",
  "Une démarche de prévention et de traitement des violences, du harcèlement et des discriminations (indicateur 12, et 14 et 15 pour les CFA).",
  "Un suivi effectif des modules à distance et un référent pédagogique au-delà de 8 intervenants sur une formation (indicateur 19).",
  "Une supervision renforcée quand moins de 50 % des heures sont assurées par des permanents (indicateur 20).",
  "Des contrats de sous-traitance ou de portage écrits, qui prévoient le respect du référentiel (indicateur 27).",
  "Une analyse des risques sur la qualité des formations, en plus de l'amélioration continue (indicateur 32).",
  "Un nouvel indicateur 33 pour les CFA : l'évaluation des contenus et des enseignements par les apprentis, distincte de la satisfaction.",
];

const aides = [
  { titre: "Information du public", texte: "Fiches formation complètes (objectifs, durée, tarif, modalités) et numéro de déclaration d'activité.", ind: "Ind. 1" },
  { titre: "Analyse du besoin et positionnement", texte: "Questionnaire de positionnement envoyé et relancé avant chaque session.", ind: "Ind. 4 et 8" },
  { titre: "Information des stagiaires", texte: "Livret d'accueil et convocation transmis pour chaque session.", ind: "Ind. 9" },
  { titre: "Atteinte des objectifs", texte: "Évaluation des acquis par QCM noté automatiquement, attestations de fin de formation.", ind: "Ind. 11" },
  { titre: "Assiduité", texte: "Feuilles d'émargement électroniques signées en ligne.", ind: "Ind. 11 et 12" },
  { titre: "Appréciations", texte: "Évaluations à chaud, à froid et du formateur, envoyées et relancées automatiquement.", ind: "Ind. 30" },
  { titre: "Amélioration continue", texte: "Pré-audit sur les 33 indicateurs, à relancer pour suivre votre progression.", ind: "Ind. 32" },
  { titre: "Veille réglementaire", texte: "Veille automatique sur le référentiel et ses évolutions.", ind: "Ind. 23" },
  { titre: "Bilan pédagogique et financier", texte: "BPF préparé à partir de vos sessions, prêt à déclarer.", ind: "Obligation annuelle" },
];

const Qualiopi = () => {
  const { session, user: authUser } = useAuth();
  const role = authUser?.user_metadata?.role;
  const retourHref = session ? (role === "client" ? "/espace-client" : "/dashboard") : "/";
  return (
  <div className="flex flex-col min-h-screen">
    <Header />
    <main className="flex-grow bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <Link to={retourHref} className="text-exsenco-blue hover:text-blue-800 text-sm">&larr; Retour</Link>
        <h1 className="text-3xl font-bold mt-4 mb-2" style={{ color: "#25245e" }}>Référentiel Qualiopi</h1>
        <p className="text-gray-500 mb-8">
          Le référentiel national qualité compte 7 critères et 33 indicateurs depuis le 1er novembre 2026 (version 10).
          Voici ce qu'il contient et comment QualioFlex vous aide à réunir les preuves attendues.
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8">
          <h2 className="font-bold text-blue-900 mb-2">Qu'est-ce que Qualiopi ?</h2>
          <p className="text-sm text-blue-800">
            La certification Qualiopi est obligatoire depuis le 1er janvier 2022 pour les organismes de formation qui veulent accéder
            aux financements publics et mutualisés (CPF, OPCO, France Travail, Régions...). Elle est délivrée par un organisme
            certificateur accrédité par le COFRAC, sur la base du référentiel national qualité.
          </p>
        </div>

        <section className="bg-white border-2 rounded-xl p-6 mb-8" style={{ borderColor: "#f2901e" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "#25245e" }}>Ce qui change depuis le 1er novembre 2026</h2>
          <p className="text-sm text-gray-500 mb-4">
            Le décret n° 2026-728 du 1er août 2026 a révisé le référentiel : les 7 critères restent, le nombre d'indicateurs passe de
            32 à 33 et une dizaine d'entre eux sont renforcés. Le guide de lecture version 10 précise ce que l'auditeur attend.
            Tout audit réalisé depuis le 1er novembre 2026 porte sur cette nouvelle version.
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            {nouveautes.map((n) => (
              <li key={n} className="flex gap-2"><span aria-hidden style={{ color: "#f2901e" }}>•</span><span>{n}</span></li>
            ))}
          </ul>
        </section>

        <h2 className="text-xl font-bold mb-3" style={{ color: "#25245e" }}>Les 7 critères</h2>
        <div className="space-y-3 mb-10">
          {criteres.map((c) => (
            <div key={c.num} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white text-sm" style={{ background: "#25245e" }}>
                {c.num}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{c.titre}</p>
                <p className="text-xs text-gray-400 mb-1">{c.indicateurs}</p>
                <p className="text-sm text-gray-500">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-xl p-5">
          <h2 className="font-bold mb-3" style={{ color: "#f2901e" }}>Comment QualioFlex vous aide</h2>
          <ul className="text-sm text-gray-700 space-y-2">
            {aides.map((a) => (
              <li key={a.titre} className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-orange-100 last:border-0 pb-2 last:pb-0">
                <span><strong>{a.titre}</strong> : {a.texte}</span>
                <span className="text-xs text-gray-500 whitespace-nowrap">{a.ind}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-gray-500 mt-4">
            QualioFlex vous aide à produire et ranger vos preuves ; la décision de certification appartient à votre organisme certificateur.
            Certains indicateurs (formations certifiantes, alternance, CFA) ne concernent que certains organismes.
          </p>
          <p className="text-xs text-gray-400 mt-3">
            Sources :{" "}
            <a href="https://travail-emploi.gouv.fr/referentiel-national-qualite-guide-de-lecture-qualiopi" target="_blank" rel="noopener noreferrer" className="text-exsenco-blue hover:underline">Ministère du Travail — référentiel national qualité et guide de lecture</a>
            {" · "}
            <a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054608509" target="_blank" rel="noopener noreferrer" className="text-exsenco-blue hover:underline">Décret n° 2026-728 du 1er août 2026 (Légifrance)</a>
          </p>
        </div>
      </div>
    </main>
    <Footer />
  </div>
  );
};

export default Qualiopi;
