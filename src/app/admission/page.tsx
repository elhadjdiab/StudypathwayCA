import Image from "next/image";
import { Callout } from "@/components/Callout";
import { Outbound } from "@/components/Outbound";
import { PageHeader } from "@/components/PageHeader";
import { official } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Admission et permis d’études au Canada",
  description:
    "Parcours IRCC dans l’ordre : établissement désigné, lettre d’acceptation, CAQ ou lettre d’attestation, preuve de fonds, permis d’études, permis postdiplôme et résidence permanente.",
  path: "/admission",
  image: "/images/college-students-3990783_1280.jpg",
  imageAlt: "Étudiants qui marchent sur un campus",
});

const pathway = [
  { n: "01", href: "#eed", title: "Choisir un établissement désigné" },
  { n: "02", href: "#lettre", title: "Obtenir la lettre d’acceptation" },
  { n: "03", href: "#attestation", title: "Obtenir le CAQ ou la lettre d’attestation" },
  { n: "04", href: "#documents", title: "Réunir les documents et la preuve de fonds" },
  { n: "05", href: "#permis", title: "Demander le permis d’études à IRCC" },
  { n: "06", href: "#etudes", title: "Étudier en respectant le permis" },
  { n: "07", href: "#ptpd", title: "Demander le permis de travail postdiplôme" },
  { n: "08", href: "#residence", title: "Viser la résidence permanente" },
];

const schools = {
  cegeps: ["Collège Ahuntsic (Montréal)", "Collège Maisonneuve (Montréal)", "Collège Jean-de-Brébeuf (Montréal)", "Collège de Rosemont (Montréal)"],
  prives: ["Collège Stanislas (Montréal)", "Collège international Marie de France (Montréal)", "Collège Saint-Jean-Vianney (Montréal)"],
  quebecUniversities: ["Université de Montréal", "Université Laval (Québec)", "Université de Sherbrooke", "Université McGill (Montréal)", "Université du Québec à Montréal (UQAM)"],
  ontarioUniversities: ["Université de Toronto", "Université York (Toronto)", "Université d’Ottawa", "Université Western (London)", "Université McMaster (Hamilton)"],
  ontarioColleges: ["George Brown College (Toronto)", "Humber College (Toronto)", "Seneca College (Toronto)", "Fanshawe College (London)", "Durham College (Oshawa)"],
};

export default function AdmissionPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-16">
      <PageHeader
        path="/admission"
        kicker="Dossier"
        title="Processus d’admission"
        lede="L’école accepte d’abord le dossier. IRCC décide ensuite du permis d’études. La résidence permanente, quand elle est possible, se demande après les études, par un programme distinct."
      />

      <nav aria-label="Ordre du parcours" className="border border-line">
        <ol>
          {pathway.map((step) => (
            <li key={step.href} className="border-b border-line last:border-b-0">
              <a href={step.href} className="flex items-baseline gap-4 px-4 py-3 hover:bg-paper-2">
                <span className="font-display text-sm text-maple">{step.n}</span>
                <span className="text-ink">{step.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="prose-guide">
        <h2 id="eed">1. Choisir un établissement désigné</h2>
        <p>
          Un permis d’études vise un{" "}
          <Outbound href={official.dli}>établissement d’enseignement désigné</Outbound> (EED).
          Toutes les écoles primaires et secondaires le sont. Au postsecondaire, il faut
          vérifier le nom de l’école sur la liste d’IRCC avant de payer des frais d’admission.
        </p>
        <p>
          Si le projet inclut de travailler après le diplôme, le choix se fait aussi selon
          l’admissibilité au{" "}
          <Outbound href={official.pgwpEligibility}>permis de travail postdiplôme</Outbound>.
          Un diplôme d’un EED ne donne pas ce permis automatiquement. Le niveau du programme,
          sa durée et, pour plusieurs formations autres qu’un baccalauréat, une maîtrise ou
          un doctorat, le domaine d’études comptent dès le dépôt du permis d’études.
        </p>

        <h2 id="lettre">2. Obtenir la lettre d’acceptation</h2>
        <p>
          Chaque école fixe ses pièces, ses seuils de langue et ses dates. La{" "}
          <Outbound href={official.documents}>lettre d’acceptation</Outbound> arrive une fois
          le dossier accepté. Pour un étudiant du postsecondaire, l’établissement est ensuite
          invité à confirmer cette lettre dans la demande de permis. S’il ne répond pas dans
          le délai, IRCC renvoie la demande et rembourse les frais de traitement.
        </p>
        <p>
          La façon de déposer le dossier dépend de la province. Les listes ci-dessous sont
          des points de départ, pas un palmarès.
        </p>

        <h3 id="quebec">Québec</h3>
        <p>
          Les cégeps se placent entre le secondaire et l’université. Plusieurs cégeps publics
          de Montréal reçoivent les dossiers par le <Outbound href={official.sram}>SRAM</Outbound>.
          D’autres régions ont leur propre service. Les collèges privés et les universités
          reçoivent souvent la demande directement.
        </p>
        <h3>Cégeps</h3>
        <ul>
          {schools.cegeps.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <h3>Collèges privés</h3>
        <ul>
          {schools.prives.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <h3>Universités</h3>
        <ul>
          {schools.quebecUniversities.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>

        <h3 id="ontario">Ontario</h3>
        <Callout title="Deux plateformes, deux dossiers">
          <p>
            Les universités passent par le <Outbound href={official.ouac}>OUAC</Outbound>.
            Les collèges passent par <Outbound href={official.collegesOntario}>Ontario Colleges</Outbound>.
          </p>
        </Callout>
        <h3>Universités</h3>
        <ul>
          {schools.ontarioUniversities.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <h3>Collèges</h3>
        <ul>
          {schools.ontarioColleges.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <p>Côté collège, le dépôt suit en général trois gestes :</p>
        <ol>
          <li>Créer un compte sur Ontario Colleges.</li>
          <li>Choisir l’établissement et le programme.</li>
          <li>Téléverser les relevés et les autres pièces demandées.</li>
        </ol>

        <h3 id="autres">Les autres provinces</h3>
        <p>
          En Colombie-Britannique, en Alberta, dans les Prairies et dans l’Atlantique, la
          demande se fait le plus souvent sur le site de l’école.
        </p>
        <ul>
          <li>Colombie-Britannique : UBC, Université Simon Fraser, Université de Victoria.</li>
          <li>Alberta : Université de Calgary, Université de l’Alberta, Université de Lethbridge.</li>
          <li>Saskatchewan et Manitoba : Université de la Saskatchewan, Université de Regina, Université du Manitoba, Université de Winnipeg.</li>
          <li>Atlantique : Université Dalhousie (Halifax), Université du Nouveau-Brunswick.</li>
        </ul>
        <p>
          Si les documents ne sont ni en français ni en anglais, prévois une traduction.
        </p>

        <h2 id="attestation">3. Obtenir le CAQ ou la lettre d’attestation</h2>
        <p>
          La lettre d’acceptation ne suffit pas, dans la plupart des cas, pour ouvrir la
          demande de permis. Il faut ensuite une place confirmée par la province ou le
          territoire.
        </p>
        <ul>
          <li>
            Hors Québec, c’est une{" "}
            <Outbound href={official.pal}>lettre d’attestation provinciale ou territoriale</Outbound>{" "}
            (LAP ou LAT). La province la délivre, et l’école indique comment la demander.
            Il faut en général accepter l’offre et payer les droits, en partie ou en totalité.
          </li>
          <li>
            Au Québec, c’est un{" "}
            <Outbound href={official.caq}>certificat d’acceptation du Québec</Outbound> (CAQ)
            pour études. La lettre d’attestation de délivrance du CAQ se joint à la demande
            de permis d’études.
          </li>
        </ul>
        <p>
          La LAP ou la LAT se joint à la demande de permis, au moment du dépôt. Une lettre
          délivrée pendant l’année plafond 2026 reste valide jusqu’au 31 décembre 2026, sauf
          si elle indique une date plus courte. Elle doit être valide le jour de la demande.
          Elle n’a pas à l’être encore le jour de la rentrée.
        </p>
        <Callout title="Une exemption vise certains cycles supérieurs">
          <p>
            Depuis le 1er janvier 2026, un programme de maîtrise ou de doctorat dans un EED
            public n’exige pas de LAP ou de LAT. Au Québec, les critères de la province
            restent à remplir, dont le CAQ. L’école primaire et le secondaire ont aussi leurs
            propres exemptions, détaillées sur la page d’IRCC.
          </p>
        </Callout>

        <h2 id="documents">4. Réunir les documents et la preuve de fonds</h2>
        <p>
          <Outbound href={official.documents}>IRCC</Outbound> demande, selon la situation :
        </p>
        <ol>
          <li>La lettre d’acceptation, toujours requise pour un étudiant qui vient étudier.</li>
          <li>La LAP, la LAT ou l’attestation de CAQ, sauf exemption.</li>
          <li>Un passeport ou un document de voyage valide, et deux photos récentes.</li>
          <li>
            Une <Outbound href={official.funds}>preuve de ressources financières</Outbound>,
            toujours obligatoire.
          </li>
          <li>Une lettre d’explication, recommandée : pourquoi le Canada, et quelles sont tes responsabilités d’étudiant.</li>
          <li>Un examen médical, un certificat de police ou des pièces propres au bureau des visas, seulement si ta situation les exige.</li>
        </ol>
        <p>
          La preuve de fonds couvre trois choses, sans compter sur un emploi au Canada : les
          droits de scolarité, les frais de subsistance, et le transport aller-retour pour
          toi et les membres de la famille qui t’accompagnent. Pour la première année, les
          fonds doivent être démontrés. Pour un programme plus long, il faut aussi expliquer
          comment le reste sera payé.
        </p>
        <p>
          Hors Québec, pour une demande déposée le 1er septembre 2026 ou après, IRCC fixe
          les frais de subsistance de la première année à <strong>23&nbsp;448&nbsp;$</strong> pour
          une personne. Ce montant exclut la scolarité et le transport. Il passe à
          29&nbsp;192&nbsp;$ pour deux personnes. Le tableau complet, et le barème précédent
          de 22&nbsp;895&nbsp;$ pour une demande déposée entre le 1er janvier 2025 et le
          31 août 2026, est sur la page de la preuve de fonds.
        </p>
        <p>
          Au Québec, le montant à démontrer pour le CAQ est celui publié par le Québec
          pour la sélection temporaire, pas le tableau fédéral.
        </p>
        <Callout title="Les relevés bancaires ne suffisent pas seuls">
          <p>
            IRCC demande aussi la provenance de l’argent : reçus de scolarité, bourse, prêt,
            lettre du répondant, relevés des six derniers mois. Un dépôt récent sans
            explication affaiblit le dossier.
          </p>
        </Callout>

        <h2 id="permis">5. Demander le permis d’études à IRCC</h2>
        <p>
          La demande se fait <Outbound href={official.apply}>en ligne</Outbound>, que tu sois
          à l’extérieur du Canada ou déjà au pays, et avant le voyage si tu n’es pas encore
          ici. Les frais indiqués par IRCC pour le permis d’études sont de{" "}
          <strong>150&nbsp;$</strong>. Le délai de traitement varie selon le pays.
        </p>
        <p>
          Une demande incomplète n’est pas finalisée. La lettre d’acceptation va dans son
          champ propre : y ajouter d’autres pièces autorise leur envoi à l’école. La LAP ou
          le CAQ va dans le champ prévu, ou dans les renseignements sur le client si ce
          champ manque. Une exemption se prouve dans ce même espace.
        </p>
        <p>
          Si ta nationalité exige un visa de résident temporaire ou une autorisation de
          voyage électronique, cette étape de voyage se règle avec la demande de permis
          faite de l’extérieur du Canada. Le permis approuvé nomme l’établissement où tu
          es autorisé à étudier.
        </p>

        <h2 id="etudes">6. Étudier en respectant le permis</h2>
        <p>
          Le permis autorise les études dans l’établissement désigné, aux conditions qui y
          sont écrites. Le travail hors campus, quand il est permis, commence après le début
          du programme.
        </p>
        <p>
          <Outbound href={official.workOffCampus}>IRCC</Outbound> autorise jusqu’à{" "}
          <strong>24&nbsp;heures par semaine</strong> hors campus pendant les sessions, pour
          un étudiant à temps plein dans un programme d’au moins six mois qui mène à un
          diplôme ou à un certificat, si le permis porte la condition de travail et qu’un
          numéro d’assurance sociale a été obtenu. Pendant un congé prévu par l’école d’au
          moins sept jours consécutifs, les heures peuvent être illimitées, dans la limite
          de 150 jours consécutifs et de 180 jours par année civile. Un congé autorisé ou
          un changement d’école sans être aux études interrompt ce droit.
        </p>

        <h2 id="ptpd">7. Demander le permis de travail postdiplôme</h2>
        <p>
          Le <Outbound href={official.pgwp}>permis de travail postdiplôme</Outbound> (PTPD)
          sert à acquérir de l’expérience au Canada après un programme admissible. La demande
          se fait dans les <strong>180 jours</strong> après que l’école a établi les notes
          finales. Le permis d’études doit avoir été valide à un moment de ces 180 jours.
          Le statut d’étudiant à temps plein est exigé pour chaque trimestre, avec une
          souplesse possible au dernier.
        </p>
        <p>La durée possible dépend du programme, et aussi de la date d’expiration du passeport :</p>
        <ul>
          <li>Au moins 8 mois, ou 900 heures pour une attestation au Québec, et moins de 2 ans : au plus la durée du programme.</li>
          <li>2 ans ou plus : jusqu’à 3 ans.</li>
          <li>
            Maîtrise d’au moins 8 mois : jusqu’à 3 ans, même si le programme dure moins de
            2 ans. Cette règle, en vigueur depuis le 15 février 2024, ne couvre pas un
            certificat ou un diplôme de niveau inférieur.
          </li>
        </ul>
        <p>
          Depuis le 1er novembre 2024, la plupart des demandes incluent un test de langue
          fait en personne, daté de moins de deux ans. IRCC accepte le CELPIP-General,
          l’IELTS General Training et le PTE Core en anglais, le TEF Canada et le TCF Canada
          en français.
        </p>
        <ul>
          <li>Baccalauréat, maîtrise ou doctorat : NCLC 7 dans les quatre habiletés. Aucun domaine d’études imposé.</li>
          <li>
            Autre programme universitaire : NCLC 7, et un domaine admissible si la demande
            de permis d’études a été déposée le 1er novembre 2024 ou après.
          </li>
          <li>
            Programme collégial, polytechnique ou non universitaire : NCLC 5, avec la même
            exigence de domaine pour une demande de permis d’études déposée à cette date
            ou après.
          </li>
        </ul>
        <p>
          Les cours d’anglais ou de français langue seconde, les programmes surtout suivis
          à distance et un PTPD déjà obtenu ferment cette voie. La liste des domaines
          admissibles change avec les pénuries de main-d’œuvre : elle se vérifie sur la
          page d’admissibilité avant de choisir le programme, pas le jour du diplôme.
        </p>

        <h2 id="residence">8. Viser la résidence permanente</h2>
        <p>
          Le permis d’études et le PTPD sont temporaires. La résidence permanente passe par
          une demande séparée. Être diplômé au Canada ouvre des voies. Elle ne les accorde pas.
        </p>
        <h3>Hors Québec</h3>
        <p>
          La{" "}
          <Outbound href={official.cec}>catégorie de l’expérience canadienne</Outbound>{" "}
          d’Entrée express demande, entre autres, de prévoir habiter à l’extérieur du Québec
          et d’avoir au moins 12 mois d’expérience de travail qualifié à temps plein, ou
          l’équivalent à temps partiel, dans une profession FEER 0, 1, 2 ou 3. Cette
          expérience est acquise au Canada au cours des trois années précédant la demande,
          après le diplôme, avec un statut de travail légal. Le travail fait pendant les
          études n’entre pas dans ce calcul. Le niveau de langue suit l’emploi, dans les
          quatre habiletés.
        </p>
        <p>
          Le profil <Outbound href={official.expressEntry}>Entrée express</Outbound> classe
          les candidats. Un profil ne vaut pas une invitation à demander la résidence
          permanente : l’invitation dépend du pointage et des rondes.
        </p>
        <p>
          Le <Outbound href={official.pnp}>Programme des candidats des provinces</Outbound>{" "}
          permet à une province ou à un territoire de désigner une personne qui veut s’y
          établir. Chaque province fixe ses critères et son volume. Une désignation liée à
          Entrée express ajoute 600 points au classement. Le Québec et le Nunavut n’offrent
          pas ce programme.
        </p>
        <h3>Au Québec</h3>
        <p>
          La sélection permanente est provinciale, puis la résidence permanente se demande
          au fédéral avec un certificat de sélection du Québec.
        </p>
        <p>
          Le <Outbound href={official.peq}>Programme de l’expérience québécoise</Outbound> a
          reçu des demandes du 2 juillet au 31 octobre 2026. Cette période est fermée depuis
          le 31 octobre 2026, et aucune nouvelle période n’est annoncée. Les personnes qui
          veulent s’établir au Québec déposent une déclaration d’intérêt dans Arrima et
          peuvent recevoir une invitation au{" "}
          <Outbound href={official.pstq}>Programme de sélection des travailleurs qualifiés</Outbound>.
          La déclaration est gratuite. Elle ne garantit pas l’invitation. Le français exigé
          dépend du volet, et il se démontre par un document accepté par le ministère, y
          compris lorsque le français est la langue maternelle.
        </p>
        <p>
          Les critères, les plafonds et les périodes de réception changent. Les pages
          d’IRCC et du Québec de l’année de la demande restent la référence. Les montants
          de cette page ont été relevés en décembre 2026.
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-3xl text-ink">Quatre campus à ouvrir</h2>
        <p className="mt-3 text-ink-soft">
          Ces quatre écoles sont des établissements désignés. Leur site donne les programmes,
          les dates et la façon d’obtenir la lettre d’acceptation.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Campus
            href="https://www.ulaval.ca/"
            image="/images/TypingPC.jpg"
            alt="Personne qui travaille sur un ordinateur"
            title="Université Laval"
            text="Québec. Dossier déposé auprès de l’université, puis CAQ."
          />
          <Campus
            href="https://www.umontreal.ca/"
            image="/images/Montreal.jpg"
            alt="Vue de Montréal"
            title="Université de Montréal"
            text="Montréal. Admission directe, puis certificat d’acceptation du Québec."
          />
          <Campus
            href="https://www.utoronto.ca/"
            image="/images/UToronto.jpg"
            alt="Campus de l’Université de Toronto"
            title="Université de Toronto"
            text="Admission universitaire via le OUAC, puis lettre d’attestation de l’Ontario."
          />
          <Campus
            href="https://www.ubc.ca/"
            image="/images/Vancouver.jpg"
            alt="Bord de mer à Vancouver"
            title="Université de la Colombie-Britannique"
            text="Vancouver. Demande auprès de l’école, puis lettre d’attestation provinciale."
          />
        </div>
      </section>
    </article>
  );
}

function Campus({
  href,
  image,
  alt,
  title,
  text,
}: {
  href: string;
  image: string;
  alt: string;
  title: string;
  text: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group border border-line bg-paper-2">
      <div className="relative aspect-[16/10]">
        <Image src={image} alt={alt} fill sizes="(min-width: 640px) 40vw, 100vw" className="object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-display text-xl text-ink group-hover:text-maple">{title}</h3>
        <p className="mt-1 text-sm text-ink-soft">{text}</p>
      </div>
    </a>
  );
}
