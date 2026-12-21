import bmxPhoto from "@/components/assets/bmx.jpg";
import bmxYouthPhoto from "@/components/assets/bmx-barn.jpg";
import bmxNorgescupPhoto from "@/components/assets/bmx-norgescup-2026.jpeg";
import ulrikGernerPhoto from "@/components/assets/ulrik-gerner.jpg";
import demoCamillaPhoto from "@/components/assets/camilla-37.png";
import joinPhoto from "@/components/assets/join-club-component-placeholder.png";
import demoRebekkaPhoto from "@/components/assets/rebekka-19-wide.png";
import demoSanderPhoto from "@/components/assets/sander-12.png";
import { RACE_PAGE_OF, RACE_PAGES } from "./race-info";
import baerumsrundenMap from "@/components/assets/bærumsrunden-fra-sandvika.jpg";
import santSalvadorMap from "@/components/assets/sant-salvador.jpg";
import mallorcaRoadPhoto from "@/components/assets/mallorca-web-road.jpg";
import mallorcaForestPhoto from "@/components/assets/mallorca-web-forest.jpg";
import mallorcaStreetPhoto from "@/components/assets/mallorca-web-street.jpg";
import mallorcaSidePhoto from "@/components/assets/mallorca-web-side.jpg";
import mallorcaLanePhoto from "@/components/assets/mallorca-web-lane.jpg";
import mallorcaTrackPhoto from "@/components/assets/mallorca-web-track.jpg";
import kitsPhoto from "@/components/assets/boc-kits.png";
import jerseyBlack from "@/components/assets/boc-jersey-black-cutout.png";
import jerseyYellow from "@/components/assets/boc-jersey-yellow-cutout.png";
import boc2Photo from "@/components/assets/boc2.jpg";
import boc3Photo from "@/components/assets/boc3.jpg";
import boc4Photo from "@/components/assets/boc4.jpg";
import bekkestuaPhoto from "@/components/assets/bekkestua-torg.jpg";
import kaffebrenneriet from "@/components/assets/kaffebrenneriet.jpg";
import bmxGruppe1Photo from "@/components/assets/bmx-gruppe-1.jpg";
import bmxStartPhoto from "@/components/assets/barnesykling.jpg";
import juniorPhoto from "@/components/assets/landevei-junior.jpg";
import spinningPhoto from "@/components/assets/spinning.jpg";
import styrkeprovenNarrow from "@/components/assets/boc1-styrkeproven.jpg";
import styrkeprovenHero from "@/components/assets/boc1-styrkeproven-wide.jpg";
import heroMobilePhoto from "@/components/assets/hero-mobile.jpg";
import heroMobileDarkPhoto from "@/components/assets/hero-mobile-darkmode.jpg";
import heroWideDarkPhoto from "@/components/assets/hero-wide-darkmode.png";
import zwiftPhoto from "@/components/assets/zwift-hero-new.png";
import zwiftCompanionIcon from "@/components/assets/zwift-companion-icon.png";
import zwiftLogoWhite from "@/components/assets/zwift-logo-white.png";
import spondZwiftEvent from "@/components/assets/spond-zwift-event.png";
import zwiftScreenHome from "@/components/assets/zwift-screen-001.jpg";
import zwiftScreenMeetup from "@/components/assets/zwift-screen-002.jpg";
import zwiftScreenMenu from "@/components/assets/zwift-screen-003.jpg";
import zwiftScreenTraining from "@/components/assets/zwift-screen-004.jpg";
import zwiftSetup from "@/components/assets/zwift-setup-boc.png";
import companionMenu from "@/components/assets/zwift/companion-1-meny.png";
import companionSearch from "@/components/assets/zwift/companion-2-sok.png";
import companionMeetups from "@/components/assets/zwift/companion-3-meetups.png";
import companionAccept from "@/components/assets/zwift/companion-4-godta.png";
import terrengPhoto from "@/components/assets/terreng.jpeg";
import velodromPhoto from "@/components/assets/velodrom-meetup.jpg";
import jakobPhoto from "@/components/assets/jakob-headshot-boc-cutout.png";
import erikSchmidtPhoto from "@/components/assets/Erik-Schmidt.png";
import reidarKveinePhoto from "@/components/assets/Reidar-Kveine.png";
import tyrifjordenRundtPhoto from "@/components/assets/vf-2018.jpg";
import { BOC_BYLAWS } from "./boc-bylaws";
import { importNews, type ImportedNews } from "./boc-news";
import genusOpenPhoto from "@/components/assets/genus-open.jpg";
import genusPhotoHansRaavand from "@/components/assets/genus-open-photos/hans-raavand.jpg";
import genusPhoto05102 from "@/components/assets/genus-open-photos/genus-open-05102.jpg";
import genusPhoto04742 from "@/components/assets/genus-open-photos/genus-open-04742.jpg";
import genusPhoto04879 from "@/components/assets/genus-open-photos/genus-open-04879.jpg";
import genusPhoto05116 from "@/components/assets/genus-open-photos/genus-open-05116.jpg";
import genusPhoto04948 from "@/components/assets/genus-open-photos/genus-open-04948.jpg";
import genusPhoto05058 from "@/components/assets/genus-open-photos/genus-open-05058.jpg";
import genusPhotoMikkelOlsson from "@/components/assets/genus-open-photos/mikkel-olsson.jpg";
import genusPhoto05069 from "@/components/assets/genus-open-photos/genus-open-05069.jpg";
import genusPhoto04913 from "@/components/assets/genus-open-photos/genus-open-04913.jpg";
import genusPhoto05128 from "@/components/assets/genus-open-photos/genus-open-05128.jpg";
import genusPhotoJonAmundsen from "@/components/assets/genus-open-photos/jon-amundsen.jpg";
import genusPhoto05070 from "@/components/assets/genus-open-photos/genus-open-05070.jpg";
import styrkeprovenRittPhoto from "@/components/assets/Styrkeproven-2023-hero.jpg";
import trondVidarThomsonPhoto from "@/components/assets/Trond-Vidar-Thomson.jpg";
import estenOversjoenPhoto from "@/components/assets/esten-oversjoen.png";
import steinArneLiePhoto from "@/components/assets/stein-arne-lie.jpg";
import christianPhoto from "@/components/assets/Christian-udø-Adriaenssens.png";
import { m, para, text } from "@/lib/rich-text";
import type { Activity, Article, Block, Club, Inline, Db, LevelId, OrgNode, Person, Photo, Race, RecommendedRoute, Sponsor, TrainingSeries, User, Venue } from "@/lib/types";
import type { SeedCtx } from "./context";
import { themeSeed } from "./org";

/**
 * Bærum og Omegn Cykleklubb — the single-sport club in the prototype.
 *
 * Structure, colours, partners and news headlines follow the real club
 * (baerumock.no); the news bodies are short summaries written for the demo,
 * not copies of the club's articles. Riders and their families are invented,
 * because a prototype about consent should not carry real people's data. The
 * photographs are drawn (see ./art.ts) for the same reason.
 */

const SPOND_SIGNUP = "https://club.spond.com/landing/signup/boc/form/80A02DFABAC3441EBF1FCF28EE0E1A7F";
const VELODROM_SPOND = "https://spond.com/invite/OHNOO";

/* ── The club's own information, in its words ──────────────────────────────
   Pages for Club.pages (the police certificate guide, the sports grant) and
   the BMX branch's «Løp og konkurranser» (OrgNode.sections), from the texts
   the club supplied and baerumock.no/løp_og_konkurranser. Only the links
   written out in those texts are linked. */
const a = (label: string, href: string): Inline => ({ type: "link", text: label, href });
const p = (...content: (string | Inline)[]): Block => para(content.map((c) => (typeof c === "string" ? text(c) : c)));
const h = (value: string): Block => ({ type: "heading", text: value });
const ul = (...items: (string | Inline[])[]): Block => ({ type: "list", items: items.map((i) => (typeof i === "string" ? [text(i)] : i)) });
const ol = (...items: (string | Inline[])[]): Block => ({ ...(ul(...items) as Extract<Block, { type: "list" }>), ordered: true });

/* Bærum Sykkelpark's backers, shown as logos on the park page (InfoSection.sponsors), each linked to its own site as Christian asked
   (21 December 2026). Logos are in sponsor-logos.tsx; Sparebankstiftelsen DNB and Sparebank 1 Østlandet have none yet and show
   their name only. Alf Johansen AS: alfjohansen.no forwards to alfj.no. */
/** The masterplan for Bærum Sykkelpark by Velosolutions (May 2026), shared from the club's OneDrive. */
const MASTERPLAN_URL = "https://1drv.ms/b/c/17192c71f79c31f4/IQAwayujk_g1QqsfUwFLGlqEAbDJ5Vmb9P4GaTMRHD7PKeg?e=fKlwoO";

const PARK_BACKERS = {
  peppes: { name: "Peppes Kolsås", kind: "Sponsor", url: "https://www.peppes.no/?utm_source=baerumock.no" },
  baerum: { name: "Bærum kommune", kind: "Offentlig støtte", url: "https://www.baerum.kommune.no/" },
  akershus: { name: "Akershus fylkeskommune", kind: "Offentlig støtte", url: "https://www.afk.no/" },
  dnb: { name: "Sparebankstiftelsen DNB", kind: "Stiftelse", url: "https://sparebankstiftelsen.no/" },
  sb1: { name: "Sparebank 1 Østlandet", kind: "Stiftelse", url: "https://www.sparebank1.no/nb/ostlandet/" },
  franzefoss: { name: "Franzefoss", kind: "Bidrag til BMX-banen", url: "https://www.franzefoss.no/?utm_source=baerumock.no" },
  alf: { name: "Alf Johansen AS", kind: "Bidrag til BMX-banen", url: "https://alfj.no/" },
} satisfies Record<string, Sponsor>;

const CLUB_PAGES: NonNullable<Club["pages"]> = [
  {
    slug: "politiattest",
    logo: { src: "/logos/politiet.svg", alt: "Politiet", width: 3652, height: 1068 },
    navLabel: "Politiattest",
    linkLabel: "Slik søker du om politiattest",
    eyebrow: "Politiattest",
    title: "Slik søker du om og deler politiattest",
    lead: "Med Digipost søker du om politiattest og viser den til idrettslaget digitalt. Det skjer i fire steg: samtykke i Min idrett, søknad hos politiet, deling fra Digipost og godkjenning av rollen.",
    teaser: "Slik søker du om politiattest og deler den digitalt med idrettslaget, via Min idrett og Digipost, steg for steg.",
    action: { label: "Søk og fremvis digitalt", href: "https://www.idrettsforbundet.no/digital/politiattest/hvordan-soke-politiattest/" },
    sections: [
      {
        id: "steg-1",
        eyebrow: "Steg 1",
        title: "Samtykke til forenklet politiattestsøknad",
        blocks: [
          h("Over 18 år"),
          p(
            "Samtykk til at idrettslaget kan innhente og sende fødselsnummeret ditt, rollen din og formålet til politiet. Det forenkler prosessen: du slipper å laste opp andre dokumenter i etterkant og kan søke direkte hos politiet etter at du har samtykket i Min idrett.",
          ),
          p(
            "Fullfør oppgaven om å samtykke via lenken du får på e-post, eller finn den på forsiden av Min idrett under Oppgaver og varsler. Når samtykket er gitt, går du videre til steg 2.",
          ),
          h("Mellom 15 og 18 år"),
          p(
            "Er du mellom 15 og 18 år, må også en foresatt samtykke til at idrettslaget kan innhente og sende personopplysningene dine til politiet, og bekrefte at du kan søke om politiattest. Slik gjør dere det:",
          ),
          ol(
            "E-post med instruksjoner: Du eller en foresatt får e-post med veiledning for samtykke. Er ikke foresatt koblet til deg i Min idrett, får dere også informasjon på e-post om hvordan dere oppretter en familierelasjon.",
            [
              text(
                "Opprett familierelasjon om nødvendig: Foresatt må ha bruker i Min idrett (idrettens ID) eller registrere en, og dere må opprette en familierelasjon. Mer informasjon står under ",
              ),
              a("spørsmål og svar", "https://www.minidrett.no/politiattest/person/sporsmal-og-svar"),
              text("."),
            ],
            "Foresatt gir samtykke: Når familierelasjonen er på plass, logger foresatt inn i Min idrett. Under Oppgaver på forsiden ligger lenken for å gi samtykke.",
            "Du gir samtykke: Når foresatt har samtykket, får du e-post og en oppgave i Min idrett med lenke til å gi ditt samtykke.",
            "Start søknad: Når begge har samtykket, blir knappen «Start søknad» aktiv, og du kan søke om politiattest direkte hos politiet.",
          ),
        ],
      },
      {
        id: "steg-2",
        eyebrow: "Steg 2",
        title: "Fullfør søknaden hos politiet",
        blocks: [
          ul("Når du har samtykket, velger du «Start søknad».", "Fullfør søknaden på politiets nettsider ved å følge instruksjonene der.", [
            text("Du kan følge "),
            a("status på søknaden hos politiet", "https://www.politiet.no/tjenester/politiattest/status-pa-soknad-om-politiattest/"),
            text("."),
          ]),
          p("Fullfør søknaden hos politiet innen fire uker etter at du har samtykket og startet søknaden fra Min idrett."),
          p(
            "Viktig: Ikke kryss av for digital postreservasjon. Da får du attesten i Digipost og kan dele den digitalt, og slipper å møte opp for å vise den til politiattestansvarlig i idrettslaget. Når politiet har behandlet søknaden, får du attesten i Digipost. Del den med politiattestansvarlig via delingsforespørselen merket «Forespørsel om deling av politiattest».",
          ),
        ],
      },
      {
        id: "steg-3",
        eyebrow: "Steg 3",
        title: "Del politiattesten fra Digipost",
        blocks: [
          p(
            "Du får forespørselen om deling før du har fått attesten fra politiet. Når attesten kommer, åpner du meldingen «Forespørsel om deling av politiattest» og trykker «Del dokument». Del bare den siste attesten du har søkt om, ikke tidligere attester (ikke eldre enn fem måneder) eller en kopi du får fra politiet.",
          ),
          p("Viktig: Bruk delingsforespørselen for å dele attesten enkelt og trygt med idrettslaget. Ikke last opp attesten i en ny melding."),
          p("Før du deler attesten, ta stilling til dette:"),
          ul(
            "Uten merknad: Del attesten sikkert med politiattestansvarlig ved å trykke «Del dokument» i Digipost. Du kan senere trekke samtykket i Digipost med «Avbryt deling», men da må attesten vises frem fysisk.",
            [
              text("Med merknad: Ikke del attesten. Takk nei til rollen ved å trykke på søppelkasseikonet ved siden av rollen "),
              a("under behandling i Roller og verv", "https://www.minidrett.no/profil/roller?tab=3"),
              text("."),
            ],
          ),
        ],
      },
      {
        id: "steg-4",
        eyebrow: "Steg 4",
        title: "Godkjenning av rollen",
        blocks: [
          p(
            "Når du har delt attesten digitalt, trenger du ikke vise den frem fysisk. Politiattestansvarlig registrerer attesten, og rollen din sendes til godkjenning i idrettslaget. Når den er godkjent, vises rollen under Min side, Roller og verv og Aktive roller, og du kan starte i den nye rollen.",
          ),
        ],
      },
    ],
  },
  {
    slug: "idrettsstipend",
    illustration: { kind: "stipend", amount: "Pott på inntil 150 000 kroner" },
    navLabel: "Idrettsstipend",
    linkLabel: "Les om idrettsstipendet",
    eyebrow: "BOC Idrettsstipend",
    title: "Idrettsstipend for unge talenter",
    lead: "BOC deler ut et idrettsstipend til unge talenter under 25 år som deltar i internasjonale konkurranser, og som gjennom aktiviteter og resultater gjør klubben synlig, gir den positiv omtale og bidrar til rekruttering. Stipendet er en oppfordring til å satse videre neste sesong.",
    teaser: "For unge talenter under 25 år som konkurrerer internasjonalt. En pott på inntil 150 000 kroner deles mellom de som får stipend, med søknadsfrist 1. september.",
    action: { label: "Send søknad til styret", href: "mailto:post@baerumock.no?subject=S%C3%B8knad%20om%20BOC%20Idrettsstipend" },
    sections: [
      {
        title: "Om stipendet",
        blocks: [
          p(
            "Idrettsstipendet ble vedtatt på årsmøtet i 2023. Stipendet er en pott som deles mellom de som får tildelt stipend, på høyst 150 000 kroner til sammen. Størrelsen på potten fastsettes i klubbens budsjett ut fra det økonomiske resultatet året før, og kunngjøres på årsmøtet når budsjettet legges frem.",
          ),
        ],
      },
      {
        title: "Kriterier for tildeling",
        blocks: [
          ul(
            "Utøveren skal ha vært medlem i BOC i minst to år og delta på ordinære treninger i regi av BOC.",
            "Utøveren må ha deltatt i norske ritt som medlem av BOC denne sesongen.",
            "Utøveren må ha brukt BOC-teamwear der det er tillatt. Unntak gjelder der nasjonal drakt, Talent Team-drakt eller lignende er påkrevd, og BOC-logoen skal være med på slik drakt så sant det er mulig.",
            "Utøveren oppfordres til å skrive reisebrev fra internasjonale ritt, som deles på klubbens nettside og Facebook-sider til inspirasjon for andre medlemmer.",
            "Utøveren oppfordres til å vise til BOC i innlegg i sosiale medier (Facebook: @Bærum og Omegn Cykleklubb (BOC), Instagram: bocsykkel).",
          ),
        ],
      },
      {
        title: "Slik søker du",
        blocks: [
          p("Send søknaden til styret på ", a("post@baerumock.no", "mailto:post@baerumock.no"), " innen 1. september, med planen din for deltakelse i internasjonale ritt."),
        ],
      },
      {
        title: "Tildeling og utbetaling",
        blocks: [
          p("Stipendet deles ut ved sesongslutt på BOCs årlige høstfest eller årsfest. Tildelt beløp utbetales mot innsendte kvitteringer for utgifter, opptil tildelt beløp."),
          p("Styrets ansvarlige for nettsider og sosiale medier tar kontakt for å avklare det praktiske rundt publiseringene i kriteriene over."),
          p("Bytter utøveren klubb året etter tildelingen, skal hele stipendet betales tilbake til BOC."),
        ],
      },
    ],
  },
  /* Bærum Sykkelpark. Rewritten 20 December 2026 at the chair's request (Christian Adriaenssens, e-mail that day): the
     introduction from chapter 3 of the masterplan by Velosolutions (May 2026, pages 42–51), the sub-projects from its
     pages 84–99, and no budget figures on the page. Grants and sponsor agreements are told as news (titles with
     «Sykkelpark», listed at the top through newsFirst), and their amounts stay in the news. The backers are named on the
     page without amounts. One page, with a list of the sub-projects that jumps to each. */
  {
    slug: "baerum-sykkelpark",
    navLabel: "Bærum Sykkelpark",
    linkLabel: "Les om Bærum Sykkelpark",
    eyebrow: "Anlegg",
    title: "Bærum Sykkelpark",
    lead: "Ved Bryn skole bygger BOC ut Bærum Sykkelpark til et moderne, inkluderende og bærekraftig sykkelanlegg for hele Bærum. Her er masterplanen for parken, delprosjektene, de som står bak, og hvor langt arbeidet har kommet.",
    teaser: "Masterplanen, delprosjektene og status for utviklingen av Bærum Sykkelpark, med nyheter om finansiering og støttespillere.",
    newsFirst: true,
    hero: {
      photoId: "b-ph-sykkelpark-pumptrack",
      credit: "Illustrasjon: Velosolutions",
      primary: { label: "Se delprosjektene", href: "#delprosjektene" },
      secondary: { label: "Slik kan du hjelpe", href: "/klubben/sykkelparken" },
    },
    sections: [
      {
        id: "om-parken",
        eyebrow: "Introduksjon",
        title: "En sykkelpark for hele Bærum",
        blocks: [
          p(
            "Terrengsykling vokser raskt, og Bryn i Bærum har alt som skal til for å bli et knutepunkt for sporten i regionen. Området ligger nær boligområder, skoler og idrettsanlegg, og er lett å nå for barn, ungdom og voksne.",
          ),
          p(
            "I dag har klubben et klubbhus og en BMX-bane her, brukt av 70–100 medlemmer tre til fire dager i uken. Terrenggruppa har rundt 120–140 aktive medlemmer, som trener ute i Bærumsmarka, mest på Gullhaug. Etterspørselen er høy, og klubben trenger mer plass. Med en utbygd park kan BOC tilby alt fra sykkelskole for de yngste til organisert trening i terrengsykling, cyclocross og pumptrack.",
          ),
          { type: "photo", photoId: "b-ph-sykkelpark-1" },
          p(
            "Parken skal ikke bare være klubbens treningsarena. Den skal være åpen for alle utenom treningstid, fra barn på løpesykkel og sparkesykkel til ungdom og voksne på terrengsykkel og elsykkel. Nær Bryn skole kan den brukes i gymtimer, på SFO og i fritiden, og bli en møteplass for barnefamilier i helger og ferier.",
          ),
          p(
            "Mange terrengsyklister deler i dag stiene med turgåere, joggere og hundeeiere. I sykkelparken blir nedoverløypene bare for sykkel, mens oppoverløypene kan deles med turgåere. Det gir færre konflikter og tryggere stier for alle.",
          ),
          p(
            "BMX-banen har allerede én til to terminfestede løp i året, regions- og norgescup, i tillegg til lokale løp og klubbmesterskap. Da kommer 100–200 ryttere og 300–500 mennesker i alt. Med en pumptrack i UCI-standard og flere løyper kan parken ta imot større arrangementer, og en dag norgesmesterskap i BMX.",
          ),
          // From the club's plan for the park (2025) and the masterplan (page 28), both «Hedvig, 5 år». First name and age only,
          // no surname: Jakob's decision, 21 December 2026.
          { type: "quote", content: [text("Vi blir skikkelig gode til å sykle, og hopper og trikser og kjører kjempefort. Det er gøy")], attribution: [text("Hedvig, 5 år")] },
        ],
      },
      {
        id: "visjon",
        eyebrow: "Visjon",
        title: "Et samlingspunkt for sykkel og aktiv fritid",
        blocks: [
          p(
            "Visjonen er at Bærum Sykkelpark skal bli et ledende, inkluderende og bærekraftig aktivitetstilbud i Bærum og Oslo-regionen, og en sykkeldestinasjon på Østlandet. Parken skal være for syklister på alle nivåer, og samle sykkelaktiviteten for hele Bærum.",
          ),
          p("I tillegg til å være trenings- og konkurransearena for organisert idrett, skal parken bli:"),
          ul(
            "et utfartsmål for familier som vil ha en skjermpause og være aktive sammen",
            "en møteplass for ungdom på fritiden, på sykkel, sparkesykkel eller skateboard",
            "et utvidet aktivitetsområde for Bryn skole og SFO",
          ),
          h("Tre hovedmål"),
          ul(
            "Skape og styrke relasjoner: mellom brukerne, skoleelevene, barnefamiliene, klubben, de frivillige og nærmiljøet.",
            "Være en aktiv møteplass som gir minner for livet: trygt og inkluderende for alle, uansett alder, nivå og bakgrunn.",
            "Spre glede: morsomme og trygge opplevelser i hverdag og helg, med mestring og fellesskap.",
          ),
        ],
      },
      {
        id: "masterplanen",
        eyebrow: "Masterplanen",
        title: "En plan for hele parken",
        blocks: [
          // Wording and the link from Christian, 21 December 2026. The PDF is 128 MB, so it is linked on OneDrive, not served from the site.
          p(
            "På oppdrag fra Bærum og Omegn Cykleklubb la Velosolutions i mai 2026 frem en masterplan for Bærum Sykkelpark. Den er rammen for utviklingen de neste årene: et balansert nett av stier, pumptrack og andre sykkelaktiviteter, utformet som en helhet og tilpasset nærmiljøet rundt Bryn skole. ",
            a("Les hele masterplanen (PDF, 128 MB)", MASTERPLAN_URL),
            ".",
          ),
          h("Utviklingsmålene"),
          ul(
            "Et komplett og variert tilbud som trekker både folk i nærmiljøet og besøkende fra nabokommunene, samtidig som grøntområdene tas vare på.",
            "Morsomme og utfordrende opplevelser for alle nivåer, fra familier og nybegynnere til erfarne utøvere, med løyper og elementer for trening og konkurranser.",
            "Beste praksis for miljø, sikkerhet og tilgjengelighet, så parken blir en inkluderende møteplass for hele lokalsamfunnet.",
          ),
          h("Bærekraft"),
          ul(
            "Sosialt: et lavterskeltilbud og en møteplass åpen for alle, som når også dem som ikke driver med organisert idrett. Parken bygger på FNs bærekraftsmål 3 og 11, god helse og bærekraftige lokalsamfunn.",
            "Økonomisk: parken drives i dag på frivillig innsats, men mer aktivitet kan på sikt gi grunnlag for drift, vedlikehold, kurs og arrangementer.",
            "Miljø: løyper og anlegg legges med minst mulig inngrep i naturen, med treverk over våte partier, naturlige dreneringsløsninger og vekt på lavt klimaavtrykk.",
          ),
          p(
            "Så langt det lar seg gjøre, blir parken tilrettelagt for brukere med nedsatt funksjons- eller bevegelsesevne. De grønne og blå løypene skal kunne brukes på sittesykkel, med og uten motor, og arenaområdet og rasteplassene får snuplasser.",
          ),
        ],
      },
      {
        id: "tidslinje",
        eyebrow: "Tidslinje",
        title: "Fra BMX-bane til sykkelpark",
        // Only dates the page and the masterplan give (status 20 December 2026, the news of that day, masterplan p. 82); no
        // amounts, as Christian asked. Asked for by Jakob, 21 December 2026.
        blocks: [p("Det som er gjort, og det som er planlagt. Trykk på et punkt for å lese mer.")],
        timeline: [
          {
            when: "2025",
            title: "Ny overflate på BMX-banen",
            text: "BMX-banen fikk nytt toppdekke og nye kuler, bygget av We Build Parks Norge, med gratis masser fra Franzefoss og gratis transport fra Alf Johansen AS. Mange foreldre i BMX-gruppa hjalp til. Klubben kjøpte også et mobilt tidtakersystem som viser mellomtider gjennom hver sving.",
            state: "done",
            href: "#stottespillere",
            linkLabel: "Se hvem som bidro",
          },
          {
            when: "Høsten 2025",
            title: "Reguleringsplanen vedtatt",
            text: "Reguleringsplanen for området ble vedtatt, samtidig som kommunen bestemte seg for å bygge ny Bryn skole med dobbel flerbrukshall ved siden av klubbhuset. Utbyggingen av parken samordnes med skolen.",
            state: "done",
          },
          {
            when: "Mai 2026",
            title: "Masterplanen er klar",
            text: "På oppdrag fra klubben la Velosolutions frem masterplanen for Bærum Sykkelpark, med nye tegninger for alle de sykkelrelaterte delprosjektene.",
            state: "done",
            href: "#masterplanen",
            linkLabel: "Les om masterplanen",
          },
          {
            when: "Desember 2026",
            title: "Med i anleggsplanen, og nye støttespillere",
            text: "Terrengløypene, pumptracken og tribunen er med i Bærum kommunes anleggsplan for 2027–2030. Akershus fylkeskommune støtter terrengløypene, og Peppes Kolsås er ny sponsor for drift og vedlikehold.",
            state: "done",
            href: "#nyheter",
            linkLabel: "Les nyhetene",
          },
          {
            when: "Februar 2027",
            title: "Ny søknad til Sparebankstiftelsen DNB",
            text: "Søknaden til Sparebankstiftelsen DNB nådde ikke opp denne gangen. Klubben søker på nytt før neste frist i februar.",
            state: "planned",
          },
          {
            when: "2027–2028",
            title: "Terrengsykkelløypene",
            text: "Først bygges hoveddelen av stinettet, med de sørlige løypene, så det tidlig blir et sammenhengende tilbud. Velosolutions arbeider med detaljprosjekteringen.",
            state: "planned",
            href: "#terrengloyper",
            linkLabel: "Les om terrengløypene",
          },
          {
            when: "2029",
            title: "UCI-pumptrack",
            text: "En pumptrack etter standarden til det internasjonale sykkelforbundet, for alle og for konkurranser på alle nivåer.",
            state: "planned",
            href: "#pumptrack",
            linkLabel: "Les om pumptracken",
          },
          {
            when: "Ikke satt",
            title: "Sosialområde med tribune",
            text: "Tribunen er med i anleggsplanen, men har foreløpig ikke fått et år.",
            state: "planned",
            href: "#tribune",
            linkLabel: "Les om tribunen",
          },
          {
            when: "Etter 2030",
            title: "Resten av parken",
            text: "De andre delprosjektene ligger i den langsiktige anleggsplanen. Klubben arbeider for å få dem frem i køen, og må finansiere freestyleparken, ferdighetsparken og trafikkbyen på andre måter, for eksempel med sponsorer.",
            state: "planned",
            href: "#delprosjektene",
            linkLabel: "Se alle delprosjektene",
          },
        ],
      },
      {
        id: "delprosjektene",
        eyebrow: "Delprosjektene",
        title: "Hva skal bygges?",
        blocks: [
          p("Parken bygges ut i faser, og delprosjektene kan bygges hver for seg når finansieringen er på plass. Hvert delprosjekt har sin egen del lenger ned på siden:"),
          ul(
            [a("Terrengsykkelløyper", "#terrengloyper")],
            [a("UCI-pumptrack", "#pumptrack")],
            [a("Barnas freestylepark", "#barnas-freestylepark")],
            [a("Freestylepark", "#freestylepark")],
            [a("Ferdighetspark og barnas trafikkby", "#ferdighetspark")],
            [a("Sosialområde med tribune", "#tribune")],
            [a("Klubbhus", "#klubbhus")],
            [a("Innendørs BMX-hall", "#bmx-hall")],
          ),
        ],
      },
      {
        id: "terrengloyper",
        eyebrow: "Delprosjekt",
        title: "Terrengsykkelløyper",
        blocks: [
          p(
            "Et kompakt nett av rundløyper i et avgrenset område ved klubbhuset. Her kan de yngste trene med god oversikt og tryggere rammer enn i skogen, mens elementene er utfordrende nok også for eldre ryttere. Løypene kan kobles sammen til traseer for konkurranser og cyclocross, og fungerer som et tilgjengelig tilbud for familier, fra løpesykkel til terrengsykkel.",
          ),
          ul(
            "Blå flytsti: hovedløypa og den mest tilgjengelige, med brede doseringer, moderate hopp og valgfrie wallrides og dropp.",
            "Rød terrengløype: brattere og mer teknisk, med større hopp. Her kommer «The Boss», parkens største hopp.",
            "En jevn stigning fra bunnen av parken til et av de høyeste punktene, for alle syklister, også uten elsykkel.",
            "Enduro nedoverløype: den lengste utforkjøringen, som sammen med stigningen blir en rundløype for terrengsykling, elsykling og arrangementer.",
            "Ferdighetsløyper i blått, rødt og svart, med økende teknisk vanskelighetsgrad.",
            "Familieløype langs elva, lett og universelt utformet.",
            "Elsykkel-løype: en teknisk og naturskjønn rundløype over broen, med smale partier.",
          ),
          p(
            "Terrengløypene er med i Bærum kommunes anleggsplan for 2027 og 2028. Først bygges hoveddelen av stinettet, med de sørlige løypene, så det tidlig blir et sammenhengende tilbud.",
          ),
          p("Støttes av Bærum kommune, Akershus fylkeskommune og Sparebankstiftelsen DNB."),
        ],
        sponsors: [PARK_BACKERS.baerum, PARK_BACKERS.akershus, PARK_BACKERS.dnb],
      },
      {
        id: "pumptrack",
        eyebrow: "Delprosjekt",
        title: "UCI-pumptrack",
        blocks: [
          p(
            "En pumptrack er en asfaltert bane med kuler og doserte svinger der du får fart ved å «pumpe» med armer og bein, uten å tråkke. Den kan brukes på sykkel, sparkesykkel og skateboard, av barn, ungdom og voksne på alle nivåer.",
          ),
          p(
            "Den nye pumptracken følger standarden til UCI, det internasjonale sykkelforbundet, og blir et konkurranseanlegg for lokale, regionale og nasjonale løp. Den dekker rundt 2 070 kvadratmeter, hovedbanen er 253 meter lang, og opptil 50 kan bruke den samtidig. I tillegg kommer en asfaltert hopplinje for viderekomne, en buet wallride og en slide box for BMX, skateboard og sparkesykkel.",
          ),
          p("Banen kan få tidtaking i VORLD-appen fra Velosolutions, som gjør mobilen til tidtaker så du kan følge din egen fremgang og sammenligne deg med andre."),
          { type: "photo", photoId: "b-ph-sykkelpark-vorld" },
          p("Pumptracken er med i Bærum kommunes anleggsplan for 2029."),
          p("Støttes av Bærum kommune."),
        ],
        sponsors: [PARK_BACKERS.baerum],
      },
      {
        id: "barnas-freestylepark",
        eyebrow: "Delprosjekt",
        title: "Barnas freestylepark",
        blocks: [
          p(
            "Et område på rundt 1 060 kvadratmeter der barn og nybegynnere kan øve på balanse, teknikk og kontroll, med elementer i tre og metall på grus og jord. Det er tre nivåer: små tabletop-hopp i grus, litt større hopp i tre, og to mellomstore hopp i trekonstruksjon.",
          ),
          { type: "photo", photoId: "b-ph-sykkelpark-barnas-freestyle" },
          p(
            "En wallride på slutten av hopplinjene styrer flyten trygt. Opphøyde plattformer gir foreldre og tilskuere god oversikt, og parken er koblet til gangveiene, BMX-banen og innkjøringen.",
          ),
        ],
      },
      {
        id: "freestylepark",
        eyebrow: "Delprosjekt",
        title: "Freestylepark",
        blocks: [
          p(
            "Neste steg etter barnas freestylepark, for viderekomne og erfarne ryttere, på rundt 1 350 kvadratmeter. Et slikt tilbud finnes ikke i Bærum eller i nærheten i dag. Fordi arealet er begrenset, er det lagt vekt på kvalitet og allsidighet fremfor lange hopplinjer.",
          ),
          { type: "photo", photoId: "b-ph-sykkelpark-freestyle" },
          ul(
            "En treningssone med luftpute: en rampe i tre gir jevn fart inn mot tre hopp i ulike størrelser, med landing på luftputa.",
            "En progresjonssone med de samme hoppene, men med landing på grus, så rytterne kan ta ferdighetene med seg ut.",
          ),
          p(
            "En startplattform i midten blir et sosialt samlingspunkt. Freestyleparken er ikke prioritert i anleggsplanen, og må finansieres på andre måter, for eksempel med sponsorer.",
          ),
        ],
      },
      {
        id: "ferdighetspark",
        eyebrow: "Delprosjekt",
        title: "Ferdighetspark og barnas trafikkby",
        blocks: [
          p(
            "Ferdighetsparken er et trygt sted å lære teknikk før du går videre til større stier: dropp, doseringer, steinpartier, smale elementer og wallrides, slik du møter dem i terrenget. Den passer for familier, nybegynnere, kurs og skoler, og leder rett inn i løypenettet.",
          ),
          { type: "photo", photoId: "b-ph-sykkelpark-ferdighetspark" },
          p(
            "Barnas trafikkby, på rundt 560 kvadratmeter, lærer barn å sykle i trafikken, med kryss, gangfelt, trafikklys og rundkjøringer. Organisasjoner for sykling i Bærum har ønsket seg en slik park, og den kan brukes av skoler, barnehager, SFO og klubben.",
          ),
          p("Ferdighetsparken og trafikkbyen er ikke prioritert i anleggsplanen, og må finansieres på andre måter."),
        ],
      },
      {
        id: "tribune",
        eyebrow: "Delprosjekt",
        title: "Sosialområde med tribune",
        blocks: [
          p("Delprosjektet dekker tre behov:"),
          ul(
            "Et sted å oppholde seg for foreldre og andre som følger barn og unge på trening, i hverdagen og i helgene.",
            "Tribuner ved BMX-banen. I dag står publikum i en gressbakke i enden av banen, med dårlig utsikt.",
            "Et start- og målområde for landeveisritt, når den nye veien, kiss and ride og parkeringen for skolen og flerbrukshallen er på plass.",
          ),
          p("Under tribunen kan det stå en container til utstyr. Sosialområdet med tribune er med i Bærum kommunes anleggsplan, foreløpig uten år."),
          { type: "photo", photoId: "b-ph-sykkelpark-tribune" },
        ],
      },
      {
        id: "klubbhus",
        eyebrow: "Delprosjekt",
        title: "Klubbhus",
        blocks: [
          p(
            "Klubbhuset ble bygget som garderobebygg for kommunens bedriftsidrettslag, og klubben har pusset det opp siden BOC tok det over. Det mangler likevel garderober, toaletter og dusjer, og sosiale rom. Huset trenger ombygging innvendig og et tilbygg.",
          ),
          p(
            "Et nytt klubbhus kan også bli en del av tilbudet til alle i parken, for eksempel med en garasje for utlån av BMX-, dirt- og terrengsykler. Oppvekst Prosjekt har tegnet to utkast: å pusse opp og bygge på dagens hus, eller å rive det og bygge nytt på samme tomt.",
          ),
          { type: "photo", photoId: "b-ph-sykkelpark-klubbhus-ombygging" },
          { type: "photo", photoId: "b-ph-sykkelpark-klubbhus-nybygg" },
          p("Mulighetsstudien for klubbhuset ble støttet av Sparebankstiftelsen DNB og Norges idrettsforbund gjennom prosjektet «FUTT, fra klubbhus til aktivitetshus»."),
        ],
      },
      {
        id: "bmx-hall",
        eyebrow: "Delprosjekt",
        title: "Innendørs BMX-hall",
        blocks: [
          p(
            "Norgescupen starter tidlig i april, når banene på Østlandet ofte fortsatt er dekket av snø, og europacupen starter enda tidligere. Flere av klubbens ryttere kjører europacup, men de nærmeste innendørsbanene ligger i Sverige og Danmark.",
          ),
          p(
            "En BMX-hall gir trening hele vinteren, flere plasser i sommerhalvåret og et tilbud også for utøvere i enduro, utfor og freeride. Det er ikke satt av plass til hallen innenfor sykkelparken, så den er et eget prosjekt for klubben.",
          ),
        ],
      },
      {
        id: "status",
        eyebrow: "Status",
        title: "Hvor langt har vi kommet?",
        blocks: [
          p("Slik var status 20. desember 2026. Nytt om finansiering, søknader og sponsoravtaler kommer som nyheter øverst på denne siden."),
          h("Plan og prosjektering"),
          ul(
            "Reguleringsplanen for området ble vedtatt høsten 2025, samtidig som kommunen bestemte seg for å bygge ny Bryn skole med dobbel flerbrukshall ved siden av klubbhuset. Utbyggingen av parken samordnes med skolen.",
            "Forprosjektet med Velosolutions ble ferdig i mai 2026, med masterplanen og nye tegninger for alle de sykkelrelaterte delprosjektene.",
            "Velosolutions arbeider med detaljprosjekteringen av terrengløypene.",
            "LINK Landskap hjelper klubben med byggesøknader og reguleringsplanen.",
            "Tilkomstveien ned til snuplassen og parkeringen var planlagt å starte i november 2026.",
          ),
          h("Kommunens anleggsplan"),
          p("Tre delprosjekter er med i Bærum kommunes anleggsplan for 2027–2030:"),
          ul("Terrengsykkelløyper, i 2027 og 2028.", "UCI-pumptrack, i 2029.", "Sosialområde med tribune, foreløpig uten år."),
          p(
            "De andre delprosjektene ligger i den langsiktige anleggsplanen, etter 2030. Klubben arbeider for å få dem frem i køen, og må finansiere freestyleparken, ferdighetsparken og trafikkbyen på andre måter.",
          ),
          h("Finansiering"),
          p(
            "Terrengløypene har fått støtte fra Akershus fylkeskommune, og Peppes Kolsås er ny sponsor for drift og vedlikehold. Klubben søker Sparebankstiftelsen DNB på nytt, er i dialog med kommunen om spillemidler, og arbeider med flere sponsorer.",
          ),
          h("Gjort så langt"),
          p(
            "I 2025 fikk BMX-banen nytt toppdekke og nye kuler, bygget av We Build Parks Norge, med gratis masser fra Franzefoss og gratis transport fra Alf Johansen AS. Mange foreldre i BMX-gruppa hjalp til. Klubben har også kjøpt et mobilt tidtakersystem som viser mellomtider gjennom hver sving.",
          ),
        ],
      },
      {
        id: "stottespillere",
        eyebrow: "Støttespillere",
        title: "De som står bak parken",
        // Each backer's logo beside what it backs (Jakob, 21 December 2026).
        backers: [
          {
            title: "Sponsor",
            items: [
              {
                sponsor: PARK_BACKERS.peppes,
                text: "midler øremerket drift og vedlikehold av sykkelparken. Medlemmer i BOC får 20 % rabatt når de henter pizza hos Peppes Kolsås.",
              },
            ],
          },
          {
            title: "Offentlig støtte",
            items: [
              { sponsor: PARK_BACKERS.baerum, text: "terrengsykkelløypene og pumptracken i anleggsplanen." },
              { sponsor: PARK_BACKERS.akershus, text: "terrengsykkelløypene." },
            ],
          },
          {
            title: "Stiftelser og fond",
            items: [
              {
                sponsor: PARK_BACKERS.dnb,
                text: "terrengsykkelløypene, utlånssykler og tilhenger til terrenggruppa, tidtakersystemet på BMX-banen, og mulighetsstudien for klubbhuset sammen med Norges idrettsforbund.",
              },
              { sponsor: PARK_BACKERS.sb1, text: "landingspute for hopptrening." },
            ],
          },
          {
            title: "Bidrag til BMX-banen",
            items: [
              { sponsor: PARK_BACKERS.franzefoss, text: "masser til nytt toppdekke." },
              { sponsor: PARK_BACKERS.alf, text: "transport." },
            ],
          },
        ],
        blocks: [
          p(
            "Takk til alle som står bak parken! Vil du eller bedriften din også stå bak parken, eller et bestemt delprosjekt? Det er også mulig å kjøpe reklameplass på gjerdene over første og tredje sving på BMX-banen. Skriv til ",
            a("post@baerumock.no", "mailto:post@baerumock.no?subject=St%C3%B8tte%20til%20B%C3%A6rum%20Sykkelpark"),
            ".",
          ),
        ],
      },
      {
        id: "hjelp",
        title: "Slik kan du hjelpe",
        blocks: [p("Klubben trenger dugnad, penger og gode ideer for å få dette til. Les hvordan du kan bidra på ", a("siden om dugnad og støtte", "/klubben/sykkelparken"), ".")],
      },
    ],
    newsAbout: { title: "Nyheter om sykkelparken", words: ["sykkelpark"] },
  },
  {
    slug: "sykkelparken",
    navLabel: "Støtt Sykkelparken",
    linkLabel: "Slik kan du støtte sykkelparken",
    eyebrow: "Dugnad og støtte",
    title: "Hjelp oss med Bærum Sykkelpark",
    lead: "Bærum Sykkelpark er klubbens anlegg for BMX og terreng, og et sted der barn og unge kan leke på sykkel også utenom treningene. Å gjøre parken ferdig er et av klubbens fire hovedmål, og det skjer med dugnad og penger fra medlemmer og de som er glad i sykling i Bærum.",
    teaser: "Slik kan du hjelpe til med å fullføre Bærum Sykkelpark: med dugnad, penger eller gode ideer.",
    action: { label: "Si fra at du vil hjelpe", href: "mailto:post@baerumock.no?subject=Dugnad%20i%20B%C3%A6rum%20Sykkelpark" },
    sections: [
      {
        id: "parken",
        eyebrow: "Om anlegget",
        title: "Hva er Bærum Sykkelpark?",
        blocks: [
          p("Les også ", a("planene for utviklingen av parken", "/klubben/baerum-sykkelpark"), ", slik klubben har meldt dem inn til Bærum kommune."),
          p(
            "Parken ligger ved Bryn skole, Gamle Lommedalsvei 99 på Rykkinn. Her har klubben bygget BMX-bane med 5 meters startrampe, pumptrack og terrengløype. Klubben har bygget anlegget stykke for stykke over flere år, ofte på dugnad.",
          ),
          p("Der BMX-gruppene og terrenggruppene trener, er parken også åpen for aktiv lek på sykkel i nærmiljøet. Helhjelm, langermet trøye og bukse er påbudt på trening."),
        ],
      },
      {
        id: "maal",
        eyebrow: "Målet",
        title: "Hva vil klubben med parken?",
        blocks: [
          p("Klubbens strategi sier at BOC skal utvikle Bærum Sykkelpark til en attraktiv sykkelarena og et naturlig samlingspunkt for medlemmene. Det betyr at parken skal:"),
          ul(
            "være en attraktiv treningsarena for BMX og terrengsykling",
            "være en trygg arena for medlemmene og en egnet treningsarena for de yngste rytterne",
            "være et nærmiljøtiltak som appellerer til aktiv lek på sykkel utenom oppsatte treningstider",
          ),
          p(
            "Klubben skal tilføre både penger og dugnadsinnsats for å få dette til. Klubbhuset skal utvikles til et naturlig samlingspunkt for medlemmene og for sykkelmiljøet i Bærum.",
          ),
        ],
      },
      {
        id: "hjelp",
        eyebrow: "Slik hjelper du",
        title: "Tre måter å bidra på",
        blocks: [
          h("Dugnad"),
          p(
            "Det er mye som må gjøres i en park: bygge, vedlikeholde, rydde og få ting på plass før sesongen. Alle kan hjelpe, uavhengig av hvor mye du kan om sykkel. Foreldre til barna som trener er særlig velkomne. Send en e-post til styret, så får du beskjed når det trengs flere hender.",
          ),
          h("Penger"),
          p(
            "Er du kunde hos Norsk Tipping eller betaler med Vipps i butikken, kan du støtte klubben uten at det koster deg noe ekstra, med Grasrotandelen og Tæpp for laget. Se ",
            a("Sånn kan du bidra", "/om-klubben/bidra"),
            ". Har du eller bedriften din lyst til å støtte parken på andre måter, ta kontakt med styret.",
          ),
          h("Ideer og kompetanse"),
          p(
            "Kan du anleggsarbeid, tegning, innkjøp, søknader til støtteordninger eller bare har gode ideer? Si fra. Klubben tar gjerne imot hjelp i planlegging og søknader om midler.",
          ),
        ],
      },
      {
        id: "kontakt",
        eyebrow: "Kontakt",
        title: "Send oss en e-post",
        blocks: [
          p(
            "Skriv til styret på ",
            a("post@baerumock.no", "mailto:post@baerumock.no"),
            " og fortell hva du kan bidra med. Du kan også snakke med en trener i BMX- eller terrenggruppene når du er i parken.",
          ),
        ],
      },
    ],
  },
  {
    slug: "bli-trener",
    navLabel: "Bli trener",
    linkLabel: "Slik blir du trener",
    eyebrow: "Frivillig",
    title: "Bli trener eller hjelpetrener i BOC",
    lead: "BOC trenger trenere og hjelpetrenere i alle gruppene. Mange starter som foreldre til et barn som trener, og lærer underveis. Klubben vil gi deg opplæring, og at flere får trenerkompetanse er et av klubbens uttalte mål.",
    teaser: "Slik kan du bli hjelpetrener eller trener, hva klubben vil gi deg, og hva du må ordne først.",
    action: { label: "Si fra at du vil hjelpe til", href: "mailto:post@baerumock.no?subject=Trener%20eller%20hjelpetrener" },
    sections: [
      {
        id: "hvorfor",
        eyebrow: "Hvorfor",
        title: "Klubben trenger deg",
        blocks: [
          p(
            "BOC skal tilby et bredt treningstilbud hele året, og det krever trenere som er der over tid. Klubbens strategi sier at BOC skal sikre kontinuerlig trenerkapasitet på to måter:",
          ),
          ul("ved å knytte til seg profesjonell trenerkompetanse, særlig for barneidretten", "ved å utdanne egne trenere og hjelpetrenere blant medlemmene"),
          p("Du trenger ikke være en erfaren rytter. Det viktigste er at du vil være sammen med gruppen, og at du er til å stole på."),
        ],
      },
      {
        id: "roller",
        eyebrow: "Roller",
        title: "Hva kan du være?",
        blocks: [
          ul(
            "Hjelpetrener: du er med treneren på treningene og hjelper til. Det er slik mange begynner, for eksempel som foreldre i BMX-gruppene («Foreldre- og hjelpetrener»).",
            "Trener: du leder treningene i en gruppe, sammen med andre trenere.",
            "Road Captain: du leder gruppeturene på landevei og sørger for at alle følger reglene og kommer trygt frem.",
            "Gruppeleder eller lagleder: du holder oversikt over gruppen, treningene og kontakten med medlemmene og foreldrene.",
          ),
        ],
      },
      {
        id: "forst",
        eyebrow: "Før du begynner",
        title: "Dette må på plass",
        blocks: [
          ul(
            [
              text("Politiattest. Alle som skal jobbe med barn og unge i klubben skal ha levert politiattest. Les hvordan du gjør det på "),
              a("siden om politiattest", "/klubben/politiattest"),
              text("."),
            ],
            [text("Beredskap. Les "), a("klubbens beredskapsplan", "/klubben/beredskapsplan"), text(", så vet du hvem som er leder og hva du gjør hvis noe skjer.")],
          ),
        ],
      },
      {
        id: "kom-i-gang",
        eyebrow: "Slik gjør du det",
        title: "Kom i gang",
        blocks: [
          ol(
            "Velg gruppen du vil hjelpe i, og snakk med treneren eller gruppelederen når du er på en trening.",
            "Send oss en e-post, så setter vi deg i kontakt med riktig person i gruppen.",
            "Ordne politiattest og les beredskapsplanen.",
            "Begynn som hjelpetrener, og få opplæring underveis.",
          ),
          p("Har du spørsmål om kurs og opplæring, spør treneren din eller styret på ", a("post@baerumock.no", "mailto:post@baerumock.no"), "."),
        ],
      },
    ],
  },
  {
    slug: "beredskapsplan",
    navLabel: "Beredskapsplan",
    linkLabel: "Les beredskapsplanen",
    eyebrow: "Beredskap",
    title: "BOCs beredskapsplan",
    lead: "Hva du bør ha med, hvem som leder og hvem som ringer hvem hvis noe skjer på trening, i ritt eller på tur, hjemme eller i utlandet. Planen er en anbefaling, og den gjelder alle aktiviteter med klubben.",
    teaser: "Anbefalt plan for trening, ritt og reiser, hjemme og ute: pårørende, ansvar, varsling og hva du gjør i utlandet.",
    sections: [
      {
        id: "parorende",
        eyebrow: "Før du drar",
        title: "Ha pårørende med deg",
        blocks: [
          p("Alle utøvere anbefales å bære på seg navn og kontaktopplysninger til pårørende, altså ICE-numre. Det gjelder all aktivitet med klubben: trening, ritt og reiser."),
          p("Opplysningene kan ligge på et laminert kort i baklommen på trøya, eller på et armbånd."),
        ],
      },
      {
        id: "ansvar",
        eyebrow: "Før du drar",
        title: "Hvem er leder?",
        blocks: [
          p("Ansvaret avklares før avreise. Ved enhver organisert trening skal det aldri være tvil om hvem som er leder."),
          ul("Lederen bestemmer hvem som kontakter sykehus, pårørende og forsikringsselskap.", "Lederen bestemmer hvem som har ansvaret for resten av gruppen."),
        ],
      },
      {
        id: "ulykke",
        eyebrow: "Hvis noe skjer",
        title: "Ved alvorlig ulykke",
        blocks: [
          ul(
            "Kontakt politi eller AMK-sentralen (112 og 113).",
            "Ta vare på hverandre og på utstyret, og ring pårørende umiddelbart. La ikke Facebook eller media bli de pårørendes første varsel om en ulykke.",
            "Ikke kontakt media selv, og vær forsiktig med å legge ut noe i sosiale medier før pårørende og venner har fått beskjed. Klubbens ledelse, eventuelt presidenten eller generalsekretæren i Norges Cykleforbund, kan være en buffer mot media.",
          ),
          p("Gjennom helårslisensen har du en avtale med Idrettens skadetelefon, 02033, for raskest mulig rehabilitering."),
        ],
      },
      {
        id: "utlandet",
        eyebrow: "Hvis noe skjer",
        title: "I utlandet",
        blocks: [
          ul(
            "Kontakt forsikringsselskapet ditt (reiseforsikringen), eventuelt SOS-alarmsentralen.",
            "Ta vare på hverandre og på utstyret, og ring pårørende umiddelbart.",
            "Velg én som hjelper den skadde på sykehuset og er kontaktledd mot pårørende og resten av gruppen.",
            "Ved alvorlig skade eller dødsfall kontakter du Utenriksdepartementet.",
          ),
          p(
            "Norges Cykleforbund har en egen beredskapsavtale med Sjømannskirken for oppfølging og bistand i utlandet. Se hvor de finnes på ",
            a("sjomannskirken.no", "https://www.sjomannskirken.no"),
            ".",
          ),
        ],
      },
    ],
    aside: {
      eyebrow: "Frivillig initiativ",
      title: "Sikker på sykkel",
      text: [
        "Sikker på sykkel er et initiativ fra tidligere BOC-medlem Hans-Christian Francke, for at syklister skal få bedre plass på veien. Målet er en lovfestet minsteavstand på 1,5 meter når bilister kjører forbi syklister, og at regelen faktisk følges opp.",
        "På sikkerpasykkel.no kan du melde inn forbikjøringer som var for nære, på under ett minutt. Du trenger ikke konto eller app. Innmeldingene blir til et kart over hvor det er mest utrygt, og det brukes overfor Stortinget og vegmyndighetene.",
      ],
      link: { label: "Les mer og meld inn", href: "https://sikkerpasykkel.no" },
    },
  },
];

/* The Terreng groups for children and youth share what they say about the way they ride, the trips, and what to bring.
   From the group's own pages (October 2026), in the club's words: no prices, which the pages do not give. */
const TERRENG_UNGE_SECTIONS: NonNullable<OrgNode["sections"]> = [
  {
    id: "filosofi",
    eyebrow: "Slik sykler vi",
    title: "Mestring på sti",
    blocks: [
      p(
        "Målet er at alle skal oppleve mestring. Vi sykler mye på sti, mindre på grus og veldig lite på asfalt, og trives best på grov sti. Treningene tilpasses den enkelte, og gruppene endrer seg med barna og foreldrene som er med.",
      ),
      p(
        "Noen sykler ritt, for tiden mest enduro og litt rundbane. De fleste sykler ikke ritt i det hele tatt. Vi er opptatt av samhold, og vil gjerne at du kommer og ser på selv om du ikke har dagen eller synes det blir for mye å delta på ritt i tillegg til alt annet. Det er plass til alle, og fokuset er å konkurrere mot seg selv.",
      ),
      p("Sesongen starter etter påske og varer til skoleferien. Den tar opp igjen når skolen starter, og varer til høstferien."),
    ],
  },
  {
    id: "turer",
    eyebrow: "Turer og skole",
    title: "Klubbtur og terrengsykkelskole",
    blocks: [
      p("Sesongen starter med en klubbtur utenbys om våren, og den avsluttes med en tur til Trysil."),
      p(
        "I uke 33 hvert år arrangerer vi terrengsykkelskole for 9–13 år. Der er det deltakere fra klubbens egne medlemmer, fra andre klubber og fra dem som ikke har sykkelklubb fra før.",
      ),
    ],
  },
  {
    id: "utstyr",
    eyebrow: "Sykkel og utstyr",
    title: "Hva du trenger",
    blocks: [
      p(
        "Alle må ha hjelm, uten unntak. Vi anbefaler terrenghjelm, gjerne med MIPS, og den kan du skaffe når du uansett må opp en størrelse. Alle må også ha med en sykkelslange til egen sykkel.",
      ),
      p(
        "Du bør ha med drikkeflaske eller sekk med drikkeblære. Treningene kan gå et stykke fra stadionområdet, så det går ikke an å legge flasken igjen hos de foresatte. Test flaskestativet i forkant, for eksempel ved å trille sykkelen ned en bratt trapp, så flasken ikke faller ut i første sving.",
      ),
      h("Vi anbefaler"),
      ul(
        "Sykkelhansker, gjerne med lange fingre og litt polstring i håndflaten. Alt fra billige til dyre hansker fungerer. Vår og høst, og i regnvær, er det lurt med vanter eller litt ekstra isolasjon.",
        "Knebeskyttere som sitter godt, så de ikke sklir ned på ankel eller legg.",
        "Ryggplate, eller sekk med ryggplate. Det er en billig ekstra forsikring hvis du uansett bruker sekk.",
        "Stive sko med stiv såle, som tursko, skatesko eller sneakers. Etter hvert bruker mange sykkelsko og klikkpedaler.",
        "Grovere dekk. Mange barnesykler leveres med dekk laget for skolevei, asfalt og grus. Når det er vått og gjørmete, er forskjellen mellom finmønstrede og grove dekk veldig stor.",
      ),
      p("Vi kjører aldri med steinharde dekk. Litt mindre luft gir bedre grep."),
    ],
  },
  {
    id: "sykkel",
    eyebrow: "Sykkel og utstyr",
    title: "Sykkelen",
    blocks: [
      p(
        "Medlemmene har alt fra 16 til 29 tommer hjul, fra sykler helt uten demping (for de yngste) til dempegaffel og fulldemper. Det viktigste er at sykkelen passer, er i god teknisk stand, særlig bremser og gir, og har gode dekk. Nesten ingen har en egen terrengsykkel. De fleste stiller med sykkelen de bruker til hverdags og til skolen, så dekkene er det som lønner seg å bruke mest energi på.",
      ),
      p(
        "For de yngste er det ofte best å velge en lett sykkel uten dempegaffel og kjøre med litt lavere dekktrykk. Dempegaffel på barnesykler er ofte tung og har liten effekt på liten vekt, men den ser kul ut. Frog og Woom lager lette sykler til de yngste. Når barna blir eldre, gir en lettere sykkel med dempegaffel ofte mer sykkel for pengene enn en tyngre fulldemper. Mange av de eldre har fulldemper, men man klarer seg lenge uten.",
      ),
      p(
        "Det er vanskelig å gi råd om sykkel, fordi folk har ulike økonomiske muligheter og prioriteringer. Spør oss gjerne om hjelp til å velge, eller om å vurdere to sykler mot hverandre.",
      ),
    ],
  },
];

const BMX_RACE_SECTIONS: NonNullable<OrgNode["sections"]> = [
  {
    id: "lop",
    eyebrow: "Løp og konkurranser",
    title: "BMX-løp er for alle aldre og nivåer",
    blocks: [
      p(
        "Alle løp i Norge har barneleker for barn under 12 år. Løpene er sosiale arrangementer med speaker, kiosk, klubbtelt og lagleder, og som BOC-rytter blir du en del av klubbteltet og fellesskapet. Alder og kjønn avgjør hvilken klasse du kjører i, og arrangøren bestemmer klassene på lokale løp.",
      ),
      h("Slik kjøres et løp"),
      p(
        "Ryttere over 12 år kjører etter utslagningsmetoden. Hver klasse deles i grupper på høyst åtte ryttere, som kjører tre eller fire innledende heat mot hverandre. De fire med lavest plasseringspoeng går videre. Avhengig av hvor mange som er med, er neste runde åttendedelsfinale, kvartfinale eller semifinale, med ett heat hver, der de fire beste går videre. I semifinalene er det 16 ryttere i to heat, og fire fra hvert går til finalen med åtte ryttere. På de fleste løp i Norge sykler alle som deltar en X-finale.",
      ),
      p(
        "Ryttere under 12 år kjører barneleker: tre eller fire innledende heat og et siste heat sammen med finalene i de eldre klassene. Det er ingen rangering, men premier til alle.",
      ),
    ],
  },
  {
    id: "for-lopet",
    eyebrow: "Løp og konkurranser",
    title: "Før løpet",
    blocks: [
      h("Påmelding"),
      p(
        "Arrangørens invitasjon legges ved arrangementet i Spond-gruppa BOC BMX. Den har påmeldingslenke, kontingent, dato, sted, tidspunkter, løpsansvarlige og klasser. Hver rytter melder seg på selv, og det er ingen nedre aldersgrense for å kjøre BMX-løp i Norge.",
      ),
      h("Lisens og medlemskap"),
      p(
        "For å kjøre løp må du ha betalt medlemskontingenten til BOC og aktivert lisens fra Norges Cykleforbund på ",
        a("sykling.no/lisens", "http://sykling.no/lisens"),
        ". Der oppretter du en profil på rytteren, som lisensen og rytternummeret knyttes til. Lisensen er gratis til og med 12 år og dekkes av NIFs barneidrettsforsikring. Klubben anbefaler at alle løser lisens, slik at de er forsikret også på trening.",
      ),
      h("Rytternummer og skilt"),
      p(
        "Hver rytter får sitt eget nummer første gang de meldes på et løp. Sekretariatet sender det til medlemsansvarlig i klubben, og nummeret følger rytteren resten av karrieren. Alle må ha nummerskilt på sykkelen. Fra året rytteren fyller 11, trengs også sideskilt (hvitt med svart skrift) og MyLaps-tidtakerbrikke, som kan lånes.",
      ),
      ul(
        "Gutter, menn og masters: gult skilt med svarte tall.",
        "Jenter og kvinner: blått skilt med hvite tall.",
        "Cruiser: rødt skilt med hvite tall.",
        "Elite, menn og kvinner: hvitt skilt med svarte tall.",
        "Junior, menn og kvinner: svart skilt med hvite tall.",
      ),
      h("Utstyr"),
      p("Påbudt:"),
      ul("Helhjelm som dekker hode og ansikt.", "Heldekkende hansker.", "Lange bukser.", "Langermet trøye."),
      p("Anbefalt:"),
      ul(
        "Lukkede sko (klikksko er tillatt fra 13 år).",
        "Legg- og albuebeskyttere.",
        "Bryst- og ryggbeskytter.",
        "Nakkekrage.",
        "BMX-briller (vanlige solbriller og sportsbriller er ikke tillatt).",
        "Campingstol til pausene i klubbteltet.",
      ),
      p("Klubbdrakt oppfordres, men i barnelekene og på løp som ikke er formelle mesterskap er det lov å kjøre i andre drakter. Klubbdrakten bestilles fra Kalas."),
    ],
  },
  {
    id: "lopsdagen",
    eyebrow: "Løp og konkurranser",
    title: "På løpsdagen",
    blocks: [
      p("Meld deg til laglederen når du kommer. Laglederen holder deg orientert gjennom hele arrangementet."),
      p(
        "Alle som deltar hjelper til med å rigge opp og ned teltet og med oppgavene som står i Spond-arrangementet. Den som frakter klubbtelt og tilhenger, får 500 kroner i godtgjørelse via utleggsskjemaet.",
      ),
      p("Our Sqorz brukes før, under og etter løp. Der kan du følge deltakere, klasser, heat og resultater live. Resultatene publiseres også på BMX Resultater."),
    ],
  },
];
const BMX_FACEBOOK = "https://www.facebook.com/BOCBMX";

/** A bundled screenshot as plain data (src and size), for a join wizard. */
const screenshot = (img: { src: string; width: number; height: number }) => ({ src: img.src, width: img.width, height: img.height });

const bmxParticipation = (fee: number): NonNullable<OrgNode["participation"]> => ({
  title: "Slik blir du med",
  intro: "BMX-gruppene er aldersinndelt og trener tirsdag og torsdag i Bærum Sykkelpark. Klubben arrangerer jevnlig rekruttdager for dem som vil prøve.",
  steps: [
    "Følg BOC BMX på Facebook for neste rekruttdag, eller kontakt post@baerumock.no.",
    "Meld deg på rekruttdagen via Spond. Klubben har noe utstyr til utlån.",
    "Til fast trening trenger du BMX-racingsykkel, helhjelm med visir og hakebeskytter, langermet trøye og bukse, sko med flat såle og sykkelhansker. Kne- og albuebeskyttere anbefales.",
    "Bli medlem i BOC og skaff lisens fra Norges Cykleforbund. Lisensen er gratis til og med 12 år.",
  ],
  note: `Treningsavgift for denne gruppen er kr ${fee.toLocaleString("nb-NO")}. Påmelding og siste beskjeder kommer i Spond.`,
  source: { kind: "web", label: "BOC BMX på Facebook", url: BMX_FACEBOOK },
});

const velodromParticipation: NonNullable<OrgNode["participation"]> = {
  title: "Fra introkurs til banetrening",
  intro:
    "Kursdatoer, kapasitet og medlemspris publiseres i BOC Velodrom-gruppen i Spond. Eystein Westgaard er baneansvarlig og en av klubbens instruktører, og medlemstilbud har inkludert sykkel, hjelm og eventuelle sko i egenandelen.",
  steps: [
    "Åpne invitasjonslenken til BOC Velodrom i Spond, eller bruk gruppekode OHNOO.",
    "Meld deg først på et introkurs. Der lærer du fastnavssykkelen, banen og de viktigste sikkerhetsreglene.",
    "Etter bestått introkurs kan du melde deg på A1-baneakkreditering.",
    "Med A1 kan du delta på åpne timer og organisert trening. Sjekk alltid Spond for gjeldende dato, pris og utstyrsinformasjon.",
  ],
  note: "Som eksempel kostet klubbens tilbud i desember 2025 kr 250 for intro og kr 350 for A1, mot ordinært kr 500 og kr 700. Dette er historiske priser; dagens tilbud står i Spond.",
  source: { kind: "spond", label: "Åpne BOC Velodrom i Spond", url: VELODROM_SPOND },
};

/**
 * «Sånn kan du bidra» (/om-klubben/bidra), agreed with Christian Adriaenssens and Anders Anker-Rasch in December 2026. Two
 * schemes, the page about helping with Bærum Sykkelpark and the page about becoming a coach. Dugnader at Tyrifjorden Rundt, Genus Open in terrain and BMX, coaches, team managers and other
 * volunteer work are to come as more ways once the needs are settled; each is one more entry in `ways` (ContributeWay).
 *
 * Checked against the bodies' own pages on 12 December 2026:
 * - Norsk Tipping: the recipient page `grasrotandelen/mottaker/984061501` is the club's («BÆRUM OG OMEGN CYKLEKLUBB»,
 *   Org.nr 984061501) and has the button «Sett som grasrotmottaker»; «inntil 7 %» of what a player plays for goes to the
 *   chosen recipient, prizes are not affected and it costs nothing extra (norsk-tipping.no/grasrotandelen and
 *   /om-grasrotandelen). Age limit 18.
 * - Vipps (vipps.no/tæppforlaget, with its terms on the same page, #vilkar): one lot per contactless payment of 5 kr or more
 *   after choosing the Vippsnummer, three organisations drawn each month with 20 000 kr each, free, 18 and over and a VIP
 *   member, the choice stands until changed, and «Organisasjonen får ikke vite hvem som støtter den eller hva du kjøper»
 *   (terms, point 11). Vipps documents no link that opens Tæpp for laget or picks a Vippsnummer, so the page links to Vipps'
 *   own guide and gives the steps. The club's Vippsnummer is `Club.vippsNumber`, set in admin.
 */
const NT_RECIPIENT = "https://www.norsk-tipping.no/grasrotandelen/mottaker/984061501";
const VIPPS_TAEPP = "https://vipps.no/t%C3%A6ppforlaget";

const CONTRIBUTE: NonNullable<Club["contribute"]> = {
  description:
    "Slik kan du støtte Bærum og Omegn Cykleklubb: med Grasrotandelen hos Norsk Tipping og Tæpp for laget i Vipps, uten at det koster deg noe ekstra, med dugnad og støtte til Bærum Sykkelpark, og som trener eller hjelpetrener.",
  lead: [
    "BOC er bygget på fellesskap, frivillighet og sykkelglede. Det finnes mange måter å bidra til klubben på, også uten at det koster deg noe ekstra.",
    "Enten du er medlem, forelder eller bare ønsker å støtte sykkelmiljøet i Bærum, kan små bidrag gjøre en stor forskjell.",
  ],
  teaser: {
    title: "Vil du bidra til klubben?",
    text: "Det finnes flere måter å støtte BOC på. Se hvordan du kan bidra gjennom blant annet Grasrotandelen og Vipps.",
    action: "Se hvordan du kan bidra",
  },
  ways: [
    {
      id: "grasrotandelen",
      name: "Grasrotandelen",
      summary: "For deg som allerede er kunde hos Norsk Tipping.",
      eyebrow: "Norsk Tipping",
      logo: { src: "/logos/norsk-tipping.svg", alt: "Norsk Tipping", width: 120, height: 28 },
      title: "Støtt BOC med Grasrotandelen",
      text: [
        "Er du allerede kunde hos Norsk Tipping? Ved å velge Bærum og Omegn Cykleklubb som grasrotmottaker kan du bidra til klubbens aktiviteter uten at det koster deg noe ekstra eller påvirker premien din.",
        "Norsk Tipping gir da inntil 7 % av det du spiller for videre til klubben.",
      ],
      live: "grasrotandelen",
      steps: [
        { text: "Åpne Norsk Tipping." },
        { text: "Finn Grasrotandelen." },
        { text: "Søk etter Bærum og Omegn Cykleklubb eller organisasjonsnummer {nummer}.", number: "orgNumber" },
        { text: "Velg BOC som din grasrotmottaker." },
      ],
      action: { label: "Velg BOC som grasrotmottaker", href: NT_RECIPIENT },
      links: [{ label: "Om Grasrotandelen hos Norsk Tipping", href: "https://www.norsk-tipping.no/grasrotandelen/om-grasrotandelen" }],
      note: "For deg som allerede er kunde hos Norsk Tipping. Aldersgrensen er 18 år, og du velger mottaker hos Norsk Tipping.",
    },
    {
      id: "taepp-for-laget",
      name: "Tæpp for laget",
      summary: "For deg som betaler med Vipps i butikken.",
      eyebrow: "Vipps",
      // Vipps' wordmark from the header of vipps.no/tæppforlaget-maler (12 December 2026), in Vipps' orange (#FF5B24, its ground there).
      logo: { src: "/logos/vipps.svg", alt: "Vipps", width: 107, height: 28 },
      title: "Tæpp for BOC med Vipps",
      text: [
        "Bruker du Vipps til kontaktløs betaling i butikken? Da kan du gi BOC et lodd i Vipps sin månedlige trekning hver gang du tæpper med Vipps for minst 5 kroner.",
        "Hver måned trekker Vipps tre organisasjoner som får 20 000 kroner hver. Det koster ingenting ekstra å delta, og du trenger bare å velge klubben én gang.",
      ],
      figures: [
        { value: "1 lodd", label: "til BOC for hvert tæpp på minst 5 kr" },
        { value: "3 × 20 000 kr", label: "trekkes ut blant organisasjonene hver måned" },
      ],
      // Steps 3 and 4 drawn in the app, after the site owner's screenshots of it (12 December 2026).
      illustration: "taepp-for-laget",
      steps: [
        { text: "Åpne Vipps-appen." },
        { text: "Gå til VIP-området og aktiver VIP dersom du ikke allerede er medlem." },
        { text: "Velg «Tæpp for laget»." },
        // The app's search field says «Søk på navn eller nummer».
        {
          text: "Søk etter Bærum og Omegn Cykleklubb eller Vippsnummer {nummer}, og velg klubben.",
          number: "vippsNumber",
          withoutNumber: "Finn og velg Vippsnummeret til Bærum og Omegn Cykleklubb.",
        },
        { text: "Fortsett å betale som normalt." },
      ],
      action: { label: "Til Vipps-veiledningen", href: VIPPS_TAEPP },
      links: [
        { label: "Vilkår for Tæpp for laget", href: `${VIPPS_TAEPP}#vilkar` },
        { label: "Personvernerklæringen til Vipps", href: "https://vipps.no/personvern" },
      ],
      note: "Deltakelse er frivillig, krever medlemskap i Vipps VIP og har en aldersgrense på 18 år. Vipps behandler opplysninger om deltakelsen din. BOC får ikke informasjon om hvem som støtter klubben eller hva du kjøper.",
    },
    // The club's own page about helping with the park (/klubben/sykkelparken), linked from here at Jakob's request (20 December 2026).
    {
      id: "sykkelparken",
      name: "Bærum Sykkelpark",
      summary: "For deg som vil hjelpe med dugnad, penger eller ideer.",
      eyebrow: "Dugnad og støtte",
      title: "Hjelp oss med Bærum Sykkelpark",
      text: [
        "Bærum Sykkelpark er klubbens anlegg for BMX og terreng, og et sted der barn og unge kan leke på sykkel også utenom treningene. Parken bygges ut stykke for stykke, med dugnad og penger fra medlemmer, bedrifter og alle som er glad i sykling i Bærum.",
        "Du kan hjelpe med dugnad i parken, med penger, eller med kunnskap om for eksempel anleggsarbeid og søknader.",
      ],
      action: { label: "Slik kan du hjelpe", href: "/klubben/sykkelparken" },
      links: [{ label: "Planene for Bærum Sykkelpark", href: "/klubben/baerum-sykkelpark" }],
    },
    // The club's page about becoming a coach (/klubben/bli-trener), linked from here at Jakob's request (21 December 2026).
    {
      id: "bli-trener",
      name: "Bli trener",
      summary: "For deg som vil være med på treningene.",
      eyebrow: "Frivillig",
      title: "Bli trener eller hjelpetrener i BOC",
      text: [
        "BOC trenger trenere og hjelpetrenere i alle gruppene. Mange starter som foreldre til et barn som trener, og lærer underveis.",
        "Du trenger ikke være en erfaren rytter. Klubben gir deg opplæring, og du kan begynne som hjelpetrener sammen med en trener.",
      ],
      action: { label: "Slik blir du trener", href: "/klubben/bli-trener" },
    },
  ],
};

const club = (): Club => ({
  id: "boc",
  name: "Bærum og Omegn Cykleklubb",
  shortName: "BOC",
  founded: 1968,
  /* The club's own account of its history, as it wrote it. */
  history: {
    headline: "Fra ABC-klubben til eget anlegg.",
    headlineMuted: "{år} med sykling i Bærum og omegn.",
    since: 1968,
    paragraphs: [
      "Klubben ble etablert i 1968 som Asker og Bærum Cykleklubb, ABC-klubben. Fordi et idrettslag ikke kunne være registrert i to kommuner, ble navnet endret til Bærum og Omegn Cykleklubb i 1969.",
      "Klubben har leid lokaler en rekke steder i Bærum, og har hatt planer om å bygge eget klubbhus helt siden 1980-tallet. I 2013 kunne klubben etablere seg i «eget» klubbhus, og i 2017 inngikk klubben en leiekontrakt med Bærum kommune om å leie dagens klubbhus i 35 år. De leide lokalene er siden utviklet til et anlegg som svært få sykkelklubber har i dag.",
      "På få år har klubben fått egen spinningsal på Gjønnes med 28 sykler, bygget terrengløype, BMX-bane og pumptrack, og renovert klubbhuset. Styrkerommet og mekkerommet er tatt i bruk, og det har vært arrangert flere mekkekvelder.",
      "Med eget klubbhus for alle medlemmene står klubben godt rustet til å utvikle ledere, trenere og syklister, og til fortsatt å være Norges største og beste sykkelklubb.",
    ],
    milestones: [
      { year: 1968, text: "Etablert som Asker og Bærum Cykleklubb (ABC-klubben)" },
      { year: 1969, text: "Nytt navn: Bærum og Omegn Cykleklubb" },
      { year: 2013, text: "Klubben etablerer seg i «eget» klubbhus" },
      { year: 2016, text: "Terrengløypa bygges" },
      { year: 2017, text: "35 års leiekontrakt på klubbhuset med Bærum kommune, og ny BMX-bane" },
      { year: 2019, text: "Pumptrack" },
      { year: 2021, text: "Klubbhuset renoveres" },
    ],
  },
  bylaws: BOC_BYLAWS,
  /* The club's annual meetings, from the page baerumock.no/årsmøte and the minutes it links to (read in October 2026). The documents stay where the club published them. */
  annualMeetings: [
    {
      year: 2026,
      date: "2026-03-11",
      place: "Kommunegården i Sandvika",
      attendance: "10 med stemmerett",
      documents: [
        {
          label: "Sakspapirer",
          href: "https://spond.com/storage/upload/F6EEC0F9DC58AC9102A8E6089F535006/1772633859_B5A8A679/Sakspapirer_BOC_%C3%85rsm%C3%B8te_2026_-_03_03_2026.pdf",
        },
        { label: "Protokoll", href: "https://spond.com/storage/upload/F6EEC0F9DC58AC9102A8E6089F535006/1773310764_E8E08081/BOC_protokoll_%C3%A5rsm%C3%B8te_2026_-_v1.pdf" },
      ],
      decisions: [
        "Landingspute for hopp til Terreng Barn og Unge: styret fikk mandat til å godkjenne innkjøp innenfor de gitte rammene.",
        "Revidert lov etter NIFs lovnorm ble godkjent.",
        "Medlemskontingent for 2027 og treningsavgifter for 2026 ble godkjent. Aktivitetsmedlemmer og ansvarsperson for barneidretten betaler NIFs minstesats på 50 kroner, innført umiddelbart.",
        "Budsjett og organisasjonsplan ble vedtatt.",
      ],
      board: [
        { role: "Styreleder", name: "Christian Adriaenssens", term: "2 år, gjenvalg" },
        { role: "Nestleder", name: "Silje Renate Jørgensen", term: "1 år" },
        { role: "Styremedlem", name: "Jørgen Kirkelund", term: "2 år, gjenvalg" },
        { role: "Styremedlem", name: "Erik Haga", term: "2 år" },
        { role: "Styremedlem", name: "Henrik Munthe", term: "1 år" },
        { role: "Styremedlem", name: "William Ring-Andersen", term: "2 år" },
        { role: "Varamedlem", name: "Petter Thoresen", term: "1 år" },
      ],
    },
    {
      year: 2025,
      date: "2025-03-12",
      place: "Kommunegården i Sandvika",
      attendance: "24 med stemmerett og 25 med talerett",
      documents: [
        { label: "Sakspapirer", href: "https://spond.com/storage/upload/469FA99A46169E9B9D173C6CA2344774/1750164063_0BA858A9/Sakspapirer_BOC_%C3%85rsm%C3%B8te_2025.pdf" },
        { label: "Protokoll", href: "https://spond.com/storage/upload/F6EEC0F9DC58AC9102A8E6089F535006/1772634818_7B1E2E09/BOC_protokoll_%C3%A5rsm%C3%B8te_2025_-_v1__1_.pdf" },
      ],
      decisions: [
        "Mobilt tidtakerutstyr: styret fikk fullmakt til å kjøpe det, og ble bedt om å søke støtte fra stiftelser og vurdere å bruke systemet på større arrangementer.",
        "Vedlikehold av BMX-banen: alternativet med utstyr og mannskap ble godkjent.",
        "Medlemskontingent og treningsavgift for gruppene ble godkjent.",
      ],
      board: [
        { role: "Styreleder", name: "Christian Adriaenssens", term: "1 år" },
        { role: "Nestleder", name: "Silje Renate Jørgensen", term: "2 år, gjenvalg" },
        { role: "Styremedlem", name: "Marius Lundin", term: "1 år" },
        { role: "Styremedlem", name: "Gunhild Berntsen", term: "2 år, gjenvalg" },
        { role: "Styremedlem", name: "Thor Audun Saga", term: "1 år" },
        { role: "Styremedlem", name: "Jørgen Kirkelund", term: "1 år" },
        { role: "Varamedlem", name: "Ian Stendera", term: "1 år" },
      ],
    },
    {
      year: 2024,
      date: "2024-04-03",
      place: "Kommunegården i Sandvika",
      attendance: "24 stemmeberettigede",
      documents: [
        { label: "Sakspapirer", href: "https://spond.com/storage/upload/469FA99A46169E9B9D173C6CA2344774/1750163907_9B6390ED/Sakspapirer_BOC_%C3%85rsm%C3%B8te_2024.pdf" },
        { label: "Protokoll", href: "https://spond.com/storage/upload/F6EEC0F9DC58AC9102A8E6089F535006/1772634825_1137EBAB/%C3%85rsm%C3%B8teprotokoll_for_BOC_2024__1_.pdf" },
      ],
      decisions: [
        "Forprosjekt for utvikling av Bærum Sykkelpark ble vedtatt.",
        "Styret skal søke bistand til klubbens regnskapsførsel for 2024.",
        "Årsmøtet ba styret gjeninnføre samarbeidet med NCF og føre Tyrifjorden Rundt opp på terminlisten, og vedtok at BOC fremover skal arbeide for at alle ritt arrangeres etter NCFs regler og står på NCFs terminliste.",
        "Medlemskontingenten for 2025 ble holdt uendret, med minstesats på 50 kroner for ansvarsperson for barneidretten.",
        "Lovene ble oppdatert etter NIFs lov, og Arild Salte ble utnevnt til æresmedlem.",
      ],
      board: [
        { role: "Styreleder", name: "Christian Adriaenssens", term: "2 år" },
        { role: "Nestleder", name: "Silje Renate Jørgensen", term: "1 år" },
        { role: "Styremedlem", name: "Marius Lundin", term: "2 år" },
        { role: "Styremedlem", name: "Gunhild Berntsen", term: "1 år" },
        { role: "Styremedlem", name: "Thor Audun Saga", term: "2 år" },
        { role: "Styremedlem", name: "Jørgen Kirkelund", term: "2 år" },
        { role: "Varamedlem", name: "Ian Stendera", term: "1 år" },
      ],
    },
    {
      year: 2023,
      date: "2023-03-15",
      attendance: "23 stemmeberettigede",
      documents: [
        { label: "Sakspapirer", href: "https://spond.com/storage/upload/469FA99A46169E9B9D173C6CA2344774/1750163885_143B3DDB/Sakspapirer_BOC_%C3%85rsm%C3%B8te_2023.pdf" },
        { label: "Protokoll", href: "https://spond.com/storage/upload/F6EEC0F9DC58AC9102A8E6089F535006/1772634833_1F66F7F3/Referat_%C3%A5rsm%C3%B8te_Boc_2023_signert__3_.pdf" },
      ],
      decisions: [
        "Et idrettsstipend ble opprettet, med en pott på inntil 150 000 kroner til deling. Styret fikk i oppdrag å lage vedtekter for det.",
        "Medlemskontingent ble vedtatt, og styret fikk fullmakt til å justere treningsavgiftene ved behov.",
        "Organisasjonsplanen ble godkjent, og lovene ble endret etter NIFs lovnorm.",
        "Jon Gravdal ble utnevnt til æresmedlem.",
      ],
      board: [
        { role: "Styreleder", name: "Arild Salte", term: "1 år" },
        { role: "Nestleder", name: "Christian Adriaenssens", term: "2 år" },
        { role: "Styremedlem", name: "Jon Amundsen", term: "1 år" },
        { role: "Styremedlem", name: "Silje Renate Jørgensen", term: "2 år" },
        { role: "Styremedlem", name: "Per Olav Fosse", term: "1 år" },
        { role: "Styremedlem", name: "Gunhild Berntsen", term: "2 år" },
        { role: "Varamedlem", name: "Marius Lundin", term: "1 år" },
      ],
    },
    {
      year: 2022,
      date: "2022-03-02",
      place: "Bærum Idrettspark",
      attendance: "19 stemmeberettigede",
      documents: [
        { label: "Sakspapirer", href: "https://spond.com/storage/upload/469FA99A46169E9B9D173C6CA2344774/1750163869_E0F6E8C5/Sakspapirer_BOC_2022.pdf" },
        { label: "Protokoll", href: "https://spond.com/storage/upload/F6EEC0F9DC58AC9102A8E6089F535006/1772634863_EF68876B/Protokoll_%C3%A5rsm%C3%B8te_BOC_Signert_-_v1__1_.pdf" },
      ],
      decisions: [
        "Regnskapet viste et solid overskudd, som skyldtes koronastøtte, tilskudd og momsrefusjon. Pengene skal brukes i aktivitetene.",
        "Budsjettet ble godkjent, med satsing på å rekruttere flere kvinner og samarbeidsprosjektet Oslo Klassikerne sammen med andre klubber.",
        "Gruppene melder inn treningsavgifter til styret for godkjenning, og organisasjonsplanen ble godkjent.",
      ],
      board: [
        { role: "Styreleder", name: "Arild Salte", term: "1 år" },
        { role: "Nestleder", name: "Jon Amundsen", term: "1 år" },
        { role: "Styremedlem", name: "Christian Adriaenssens", term: "2 år" },
        { role: "Varamedlem", name: "Vibeke Ansteinsson", term: "1 år" },
      ],
    },
  ],
  /* From «BOC Virksomhetsidé og strategier 2023-2026» (the club's own document, 5 February 2023). The goals are the club's, not claims about how far they have come. */
  mission: {
    idea: [
      "BOC skal være en sykkelklubb for alle og skal arbeide aktivt for at medlemmene får innfridd sine personlige mål. For noen er det å stå på pallen, for andre er det nok med gode opplevelser.",
      "BOC skal også være en synlig og aktiv klubb som arrangerer sykkelritt og gjennomfører aktiviteter som bidrar til et aktivt og bredt sykkelmiljø i Norge.",
    ],
    slogan: "Det er gøy å sykle, og det er ekstra gøy å sykle sammen!",
    values: [
      { title: "Inkluderende", text: "BOC skal være en inkluderende sykkelklubb." },
      { title: "Gode opplevelser", text: "Medlemmene skal få gode sykkelopplevelser." },
      { title: "Tilfreds med egen prestasjon", text: "Vi legger til rette for at medlemmene kan være tilfreds med sin egen prestasjon." },
      { title: "Samhold", text: "BOC skal bidra til samhold blant medlemmene." },
    ],
    period: "2023 til 2026",
    goals: [
      {
        title: "Et tilbud til alle som vil sykle",
        text: "Landevei, terreng (XC, enduro, downhill), sykkelkross og BMX (racing og pumptrack), med et bredt treningstilbud hele året og trenerkapasitet over tid.",
      },
      {
        title: "Jevnere fordeling mellom kjønn og aldersgrupper",
        text: "Rekruttere barn og unge under 19 år, gjøre Bærum Sykkelpark til en trygg arena, og hindre frafall i ungdoms- og seniorklassene.",
      },
      {
        title: "En attraktiv klubb for utøvere i alle aldre",
        text: "Aktivisere passive medlemmer og foreldre, tilby lavterskelaktiviteter og turgrupper, og oppfordre til familiemedlemskap.",
      },
      {
        title: "Bærum Sykkelpark og klubbhuset som samlingspunkt",
        text: "Fullføre Bærum Sykkelpark som treningsarena og nærmiljøtiltak, og utvikle klubbhuset til et naturlig samlingspunkt.",
      },
      { title: "En veldrevet sykkelklubb", text: "Rutiner som sikrer kontinuitet i gruppene og styret, en organisasjonsplan og en kommunikasjonsplan." },
      { title: "Bedre vilkår for sykling og sykkelsport", text: "Være representert i viktige fora, og ha løpende kontakt med politikere og administrasjon i Bærum kommune." },
    ],
  },
  /* The front page's member quotes. The example quotes written for the prototype (invented demo riders) are gone; only
     Jakob Jølstad's own is left, with his own headshot. A new quote is a real member's words, given with their consent
     (see Club.testimonials). */
  testimonials: [
    {
      personId: "bp-jakob",
      shade: "light",
      notInDeck: true,
      // No quote of its own: the front page says what Jakob's quote on the Zwift page says (edited in /admin/sitater).
    },
  ],
  // «Bærum og Omegn Cykleklubb (BOC)» on Strava, club 1026.
  stravaClubUrl: "https://www.strava.com/clubs/1026",
  orgNumber: "984 061 501",
  email: "post@baerumock.no",
  // Klubbhuset in Bærum Sykkelpark (earlier Bryn Idrettspark). The chair's own number is the club's, from November 2026.
  phone: "48 08 85 68",
  address: { street: "Klubbhuset, Bærum Sykkelpark, Gamle Lommedalsvei 99", postalCode: "1348", city: "Rykkinn" },
  about:
    "Bærum og Omegn Cykleklubb er en sykkel- og triatlonklubb i Bærum, med landevei, terreng, BMX, banesykling, innendørs og triatlon. Klubben drives av frivillige, og har tilbud fra sykkelskole for de yngste til ritt på nasjonalt nivå.",
  /* The club's own description (baerumock.no) names both federations, and the chair confirmed them on 8 November 2026. */
  federations: [
    { name: "Norges Cykleforbund", short: "NCF", url: "https://sykling.no" },
    { name: "Norges Triatlonforbund", short: "NTF", url: "https://triatlon.no" },
  ],
  /* The chair, 8 November 2026: 18 members are registered in cyclocross, but only two have raced in recent years, and there is
     no training of its own. So it is named, not offered. */
  disciplinesNote: "Klubben har også medlemmer som kjører cyclocross. Det er ingen egen treningsgruppe for cyclocross.",
  heroPhotoId: "b-ph-hero",
  youthPhotoId: "b-ph-bmx-barn",
  joinPhotoId: "b-ph-join",
  // «Bli medlem» (/bli-med): the same picture as the hero on Terreng 10+ (its coverPhotoId), three riders on a gravel road.
  joinPagePhotoId: "b-ph-genus-open-04948",
  /* The statement has two jobs in one breath. The weekly training is what a
     member actually gets — 28 of the club's sessions a week are fellestrening
     — so it comes first and is what "hele året" is about: road through the
     summer, spinning and Zwift through the winter. The races and Mallorca
     follow, because those are the part a free social ride cannot arrange,
     and they are the answer to "why join a club at all". The supporting line
     names both audiences, so a parent knows in one sentence that they are in
     the right place. */
  identity: {
    // Not "hele sommeren": the race calendar is heavy from 1 May to 30 June,
    // empty through July while the club is on fellesferie, and picks up again
    // in August and September.
    headline: "Fellestreninger hele året. Ritt på vår, sommer og høst.",
    headlineMuted: "Mallorca i mars og oktober.",
    intro:
      "Fire landeveisgrupper for voksne, og egne grupper for barn og ungdom fra 5 til 17 år. Om vinteren flytter vi inn på spinning og Zwift, og i Velodromen sykler vi hele året.",
    reach: { value: "Alle nivåer", label: "nybegynner til elitesyklist" },
    newsKinds: "Referater, beskjeder og historier",
    aboutHeadline: "Bærum og Omegn Cykleklubb er en av landets største sykkelklubber, etablert i 1968.",
    aboutMuted: "Alt arbeid gjøres av frivillige, og alle er velkomne til å møte opp på en trening, uansett alder.",
    /* Written as an argument, not a description: the section has to say what
       a membership buys that turning up to a free group ride does not. */
    year: {
      headline: "Sykling er bedre sammen.",
      headlineMuted: "Å kjøre ritt i samme drakt og reise bort sammen krever en klubb.",
      note: "De fleste av oss kjører turritt- eller masterklassen, så du trenger ikke være rask for å stille. Ritt og Mallorca-turer er for medlemmer; påmelding til ritt skjer hos arrangøren.",
    },
  },
  themeId: "boc",
  logo: "wordmark",
  sponsors: [
    // The partners' own sites, tagged so they can see visits from the club's site (utm_source=baerumock.no).
    { name: "Genus", kind: "Hovedsponsor", tier: "main", url: "https://genus.co/?utm_source=baerumock.no" },
    { name: "Kalas", kind: "Klubbtøy", tier: "partner", url: "https://www.kalaswear.no/?utm_source=baerumock.no" },
    { name: "Anton Sport", kind: "Utstyr og verksted", tier: "partner", url: "https://antonsport.no/?utm_source=baerumock.no" },
  ],
  membership: {
    /* The 2027 rates, set at the annual meeting of 11 March 2026 (sak 11); the
       site shows these only (Jakob, October 2026). The 2027 rate for «Rekrutt»
       is not among the figures the club has given, so it keeps its earlier 50 kr. */
    rates: [
      { label: "Hovedmedlem", amount: 700, hint: "17–66 år" },
      { label: "Ungdom", amount: 400, hint: "Til og med 16 år", children: true },
      { label: "Honnør", amount: 350, hint: "Fra 67 år" },
      { label: "Støttemedlem", amount: 350, minor: true },
      { label: "Rekrutt, 3 måneder", amount: 50, hint: "Gir ikke lisens", minor: true },
    ],
    note: "Familiemedlemmer på samme adresse og med samme betaler får 40 % rabatt, og Spond Club legger på et administrasjonsgebyr. Treningsavgift kommer i tillegg der gruppa har det.",
    requiredFor: "Du må være medlem for å melde deg på ritt og bli med på Mallorca-turene.",
  },
  signupUrl: SPOND_SIGNUP,
  grasrotandelenOrgNumber: "984061501",
  // From Norsk Tipping's recipient page, 6 October 2026: 15 695 kr generated so far in 2026, 44 givers.
  grasrotandelenStats: { year: 2026, amountNok: 15695, givers: 44, asOf: "2026-10-06" },
  // The club's Vippsnummer as Vipps itself lists it: the search in Tæpp for laget («Finn din favoritt») gives «Bærum og Omegn
  // Cykleklubb, #32458» (the site owner's screenshots of the Vipps app, 12 December 2026). A club administrator can change it
  // under Innstillinger.
  vippsNumber: "32458",
  contribute: CONTRIBUTE,
  pages: CLUB_PAGES,
  footerLinks: [
    { label: "Medlemsfordeler", href: `/nyheter/${BOC_BENEFITS_SLUG}` },
    { label: "Styret", href: "/styret" },
  ],
  kit: {
    headline: "Sykle i klubbdrakten.",
    headlineMuted: "Fra Kalas, i race- og fritidsdesign.",
    text: [
      "Klubbdraktene produseres av Kalas og selges i perioder. Når Kalas åpner klubbutikken for et nytt drop, får du beskjed i Spond om når den åpner og hvor lenge den er åpen.",
      "Som medlem får du også fordeler hos Anton Sport, med bonus i Anton Club og fastpris på service, og 5 % av det du handler går tilbake til klubben.",
    ],
    photoId: "b-ph-kits",
    jerseys: [
      { src: jerseyYellow.src, width: jerseyYellow.width, height: jerseyYellow.height, alt: "BOCs racedrakt i klubbens gule racedesign", label: "Race" },
      { src: jerseyBlack.src, width: jerseyBlack.width, height: jerseyBlack.height, alt: "BOCs fritidsdrakt i sort med gule striper", label: "Fritid" },
    ],
    links: [{ label: "Se medlemsfordelene", href: `/nyheter/${BOC_BENEFITS_SLUG}` }],
  },
});

const venues = (): Venue[] => [
  {
    id: "b-idrettspark",
    name: "Bærum Idrettspark",
    area: "Rud",
    surface: "Asfalt og klubbhus",
    mapQuery: "Bærum Idrettspark, Rud",
    photoId: "b-ph-landevei-group",
    note: "Oppmøte for ungdom og junior. Garderober i idrettsparken.",
  },
  {
    id: "b-bekkestua",
    photoId: "b-ph-bekkestua",
    name: "Bekkestua torg",
    area: "Bekkestua",
    surface: "Oppmøtested",
    mapQuery: "Bekkestua torg, Bærum",
    note: "Vanlig oppmøte for BOC 1–4. Road Captain sier fra i Spond når gruppa møtes et annet sted.",
  },
  {
    id: "b-kaffebrenneriet",
    photoId: "b-ph-kaffebrenneriet",
    preposition: "ved",
    name: "Kaffebrenneriet",
    area: "Sandvika",
    surface: "Oppmøtested",
    mapQuery: "Kaffebrenneriet Sandvika",
    note: "Søndagens oppmøte for BOC 1–4. Gruppene samles her og sykler hver for seg.",
  },
  {
    id: "b-sykkelpark",
    pageHref: "/klubben/baerum-sykkelpark",
    preposition: "i",
    name: "Bærum Sykkelpark",
    area: "Bryn",
    surface: "BMX-bane med 5 meters startrampe",
    address: "Gamle Lommedalsvei 99, 1348 Rykkinn",
    mapQuery: "Gamle Lommedalsvei 99, Bærum",
    note: "Ved Bryn skole. Helhjelm, langermet trøye og bukse er påbudt på trening.",
  },
  {
    id: "b-gjonneshallen",
    preposition: "i",
    name: "Gjønneshallen",
    area: "Bekkestua",
    surface: "Spinningsal",
    mapQuery: "Gjønneshallen, Bærum",
    note: "Ta med håndkle og drikke. Klubben har sykler i salen.",
  },
  {
    id: "b-zwift-app",
    preposition: "i",
    name: "Zwift-appen",
    area: "Hjemme",
    surface: "Virtuell sykling på rulle",
    // Never linked (online), but the venue form requires a search text.
    mapQuery: "Zwift",
    online: true,
    photoId: "b-ph-zwift",
    note: "Du trener hjemme med rulle eller wattmåler og kobler til i Zwift. Økten starter i en Meetup, så alle kjører sammen.",
  },
  {
    id: "b-velodromen",
    preposition: "i",
    name: "Velodromen",
    area: "Asker",
    surface: "Innendørs velodrom",
    address: "Langenga 62, Asker",
    mapQuery: "Velodromen, Langenga 62, Asker",
    photoId: "b-ph-bane",
    note: "Banesykkel, hjelm og eventuelle sykkelsko kan lånes på kurs. Se Spond for gjeldende kurs og tider.",
  },
  {
    id: "b-gnist",
    name: "Gnist Gjettum",
    area: "Gjettum",
    surface: "Innendørs sykkelrom",
    mapQuery: "Gnist Gjettum, Bærum",
    note: "Vinterøkter for ungdom og junior.",
  },
  {
    id: "b-eineasen",
    name: "Eineåsen",
    area: "Eiksmarka",
    surface: "Sti og skogsvei",
    mapQuery: "Eineåsen, Bærum",
    note: "Oppmøte på parkeringen. Lykt fra oktober.",
  },
  {
    id: "b-kolsas",
    name: "Kolsås",
    area: "Kolsås",
    surface: "Sti",
    mapQuery: "Kolsåstoppen parkering, Bærum",
  },
  {
    id: "b-vestmarka",
    preposition: "i",
    name: "Vestmarka",
    area: "Vestmarka",
    surface: "Sti og grus",
    mapQuery: "Vestmarksetra, Bærum",
  },
];

/* ── Organisation ─────────────────────────────────────────────────────── */

function nodes({ at, on }: SeedCtx): OrgNode[] {
  let order = 0;
  const node = (n: Omit<OrgNode, "sortOrder" | "updatedAt"> & { updatedAt?: string }): OrgNode => ({
    sortOrder: order++,
    updatedAt: at(-30, "12:00"),
    ...n,
  });
  /* The club's Spond groups and their invite codes (årsmøtepapirene 2026, and
     the club): a group page links to the Spond group its members are in,
     which is often shared by several groups. */
  const spond = (label: string, code: string) => [{ kind: "spond" as const, label, url: `https://spond.com/invite/${code}` }];

  /* BOC 3 and BOC T-O ride at the same level and sometimes train together, so a newcomer cannot tell them apart by pace. The
     same short comparison stands on both pages (what the club told: the goal, the rolling, how they train, the commitment),
     with a link to the other. BOC T-O is kept out of the finder (OrgNode.outsideFinder), so this is where the choice is made. */
  const threeOrTo = (self: "boc3" | "to") => ({
    id: "boc-3-eller-t-o",
    title: "BOC 3 eller BOC T-O?",
    blocks: [
      p("De to gruppene sykler på samme nivå og trener av og til sammen. Det som skiller dem, er målet."),
      ul(
        "Målet: BOC 3 sykler Tyrifjorden Rundt og Lillehammer–Oslo. BOC T-O har Trondheim–Oslo som mål.",
        "Rullekjøring: BOC 3 har litt mindre fokus på roterende rullekjøring. BOC T-O sykler mer rullekjøring på trening.",
        "Trening: BOC 3 trener sammen tirsdag og torsdag, og på langtur søndag. BOC T-O trener ofte for seg selv, og noen ganger sammen med BOC 3.",
        "Forpliktelse: Alle kan bli med i BOC T-O, men du forplikter deg til å sykle Trondheim–Oslo. Det er poenget med gruppa.",
      ),
      self === "boc3" ? p(a("Les om BOC T-O", "/sykkel/landevei/boc-t-o")) : p(a("Les om BOC 3", "/sykkel/landevei/boc-3")),
    ],
  });

  return [
    node({ id: "b-boc", parentId: null, kind: "club", name: "Bærum og Omegn Cykleklubb", slug: "" }),

    node({
      id: "b-sykkel",
      kindLabels: { race: "Ritt" },
      /* From the sport's joinInfo: open sessions, and what membership is for.
         Groups with their own terms (BMX, bane, spinning) set their own. */
      firstTraining: {
        trial:
          "Alle kan møte opp på en trening, uansett alder, uten å være medlem, og du kan prøve flere ganger. Etter hvert bør du melde deg inn, men det haster ikke å bestemme seg. Du må være medlem for å kjøre ritt og bli med på Mallorca-turene.",
      },
      parentId: "b-boc",
      kind: "sport",
      name: "Sykkel",
      slug: "sykkel",
      leadTitle: "Gruppeleder",
      summary: "Fem disipliner: landevei, terreng, BMX, banesykling og innendørs.",
      description:
        "Klubben har tilbud hele året. Fellesgruppene på landevei møtes på Bekkestua torg i ukedagene og på Kaffebrenneriet i Sandvika i helgene, terrenggruppene holder til i Vestmarka og på Eineåsen, BMX har egen bane i Bærum Sykkelpark, banesyklingen går i Velodromen i Asker hele året, og om vinteren flytter mange av øktene inn på spinning og Zwift.",
      levelLabels: { discipline: "Disiplin", ageGroup: "Avdeling", team: "Gruppe" },
      coverPhotoId: "b-ph-landevei-group",
      identityPhotoId: "b-ph-landevei-corner",
      venueIds: ["b-bekkestua", "b-kaffebrenneriet", "b-idrettspark", "b-sykkelpark", "b-eineasen", "b-velodromen"],
      season: "Landevei april–oktober, BMX og terreng mars–november, innendørs november–mars, banesykling hele året",
      joinInfo: "Alle kan møte opp på en trening, uansett alder. Du trenger sykkel og godkjent hjelm. For ritt og Mallorca-turene må du være medlem, og innmelding skjer i Spond.",
      breaks: [
        { label: "Fellesferie, ingen organiserte treninger", from: on(7, 6), to: on(7, 26) },
        { label: "Innesesong: spinning, Zwift og styrke", from: on(11, 2), to: on(3, 15, 1) },
      ],
    }),

    /* ── Landevei ───────────────────────────────────────────────────────── */
    node({
      id: "b-landevei",
      /* From the club (Jakob, September 2026): no Spond needed to turn up, and
         no one is dropped. The youth groups say their own (b-landevei-ung). */
      firstTraining: {
        spondFirstTime: "Du kan møte opp uten Spond. Bli gjerne med i Spond-gruppa for Landevei, så ser du at økten blir av, og om tidspunktet eller oppmøtestedet er endret.",
        keepUp: "Du blir ikke kjørt fra. Går det for fort, samler vi gruppa, og i verste fall avtaler vi at det er greit at du sykler hjem på egen hånd.",
        bring: "Landeveissykkel og godkjent hjelm.",
        arrive: "Kom gjerne 5–10 minutter før, så rekker du å hilse på Road Captain før vi sykler. Vi starter til oppsatt tid.",
      },
      levelOptions: {
        ny: { label: "Ny på landevei eller i gruppe", hint: "Du har lite erfaring med å sykle i felt sammen med andre" },
        litt: { label: "Sykler jevnlig, men lite i gruppe", hint: "Du tar lengre turer på egen hånd og vil lære å sykle i felt. I gruppe går det lettere enn alene" },
        aktiv: { label: "Vant til å sykle i gruppe", hint: "Du trener jevnlig, sykler i rulle og holder over 30 km/t på flatene" },
      },
      parentId: "b-sykkel",
      kind: "discipline",
      name: "Landevei",
      slug: "landevei",
      // Through the winter the road riders train on Zwift; the season sits in every Landevei terminliste.
      seasonsInTerminliste: ["b-zwift"],
      leadTitle: "Road Captain",
      ridingRules: [
        {
          title: "Maks to i bredden",
          icon: "side-by-side",
          text: "I vanlig fart sykler vi maks to i bredden. I lange stigninger på smal vei legger vi oss på én rekke, eller tar sykkelveien der det finnes en.",
        },
        { title: "Ingen «half-wheeling»", icon: "level", text: "Ligg side om side med den ved siden av deg. Et halvt hjul foran presser opp farten og splitter gruppa." },
        { title: "Følg trafikkreglene", icon: "traffic", text: "Vi følger trafikkreglene også når vi sykler i gruppe." },
        { title: "Hjelm og lys", icon: "light", text: "Hjelm er påbudt på alle fellestreninger. Fra solnedgang til soloppgang skal du også ha lys foran og bak." },
        { title: "Spytt og snyt bakerst", icon: "spit", text: "Ingen spytting eller snyting, med mindre du ligger bakerst i gruppa." },
        { title: "Vis hull og sprekker", icon: "hazard", text: "Pek ut hull, sprekker og andre hindringer, og kjør rolig og forutsigbart, så syklisten bak deg kan følge." },
        { title: "Varsle stopp i god tid", icon: "stop", text: "Gi tegn i god tid før du bremser ned eller stopper." },
        { title: "Ingen blir igjen", icon: "wait", text: "Vi stopper alltid ved punkteringer og tekniske problemer, og vi forlater ingen før vi vet at de kommer seg hjem." },
      ],
      summary: "Fire fellesgrupper etter fart, og egen avdeling for barn og ungdom.",
      description: [
        "Fellestreningene går i fartsgrupper, så alle holder sammen. Hver gruppe har en Road Captain, og vi følger klubbens regler for gruppekjøring, som står lenger ned på siden.",
        "Fra april til oktober trener BOC 1–4 tirsdag og torsdag kl. 18.00 fra Bekkestua torg, og søndag kl. 10.00 er det langtur fra Kaffebrenneriet i Sandvika, der gruppene samles og sykler hver for seg. I juli er det fellesferie.",
        "Rundt mars og oktober reiser klubben en uke til Mallorca: rabattert hotell, ofte opp mot 50 deltakere og grupper på flere nivåer.",
      ].join("\n\n"),
      coverPhotoId: "b-ph-landevei-hero",
      venueIds: ["b-bekkestua", "b-kaffebrenneriet", "b-idrettspark"],
      joinGroup: { kind: "spond", label: "Bli med i Landevei i Spond", url: "https://spond.com/invite/SKUOD" },
      joinInfo: "Bli med i Spond-gruppa for Landevei, så ser du øktene og kan melde deg på. Du trenger landeveissykkel og godkjent hjelm.",
    }),
    node({
      id: "b-boc1",
      memberCount: 50, // the club's Spond list, November 2026
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      firstTraining: { pace: "33–37 km/t", distance: "Typisk 40–60 km" },
      parentId: "b-landevei",
      kind: "team",
      name: "BOC 1",
      slug: "boc-1",
      ageLabel: "Fra 17 år",
      ageRange: [17, 99],
      simpleSchedule: true,
      breaks: [{ label: "Fellesferie, ingen fellestreninger", from: on(7, 1), to: on(7, 31) }],
      summary: "Raskeste fellesgruppe, 33–37 km/t. Intervaller tirsdag, BOC Tivoli torsdag og lagsykling søndag.",
      description:
        "For deg som er vant til å sykle i felt og tåler høy fart over tid. Tirsdag er det intervaller på FTP og VO2max, torsdag BOC Tivoli med korte, harde intervaller, og søndag lagsykling med tempoturer eller langturer. Målet for 2026 er et lag som sykler smart i ritt, med makkerpar som drar sammen.",
      seasonFocus: "Vätternrunden",
      coverPhotoId: "b-ph-boc1-cover",
      venueIds: ["b-bekkestua", "b-kaffebrenneriet"],
      externalLinks: spond("BOC Landevei i Spond", "SKUOD"),
    }),
    node({
      id: "b-boc2",
      memberCount: 84, // the club's Spond list, November 2026
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      firstTraining: { pace: "30–33 km/t", distance: "Typisk 40–60 km" },
      parentId: "b-landevei",
      kind: "team",
      name: "BOC 2",
      slug: "boc-2",
      ageLabel: "Fra 17 år",
      ageRange: [17, 99],
      simpleSchedule: true,
      breaks: [{ label: "Fellesferie, ingen fellestreninger", from: on(7, 1), to: on(7, 31) }],
      summary: "30–33 km/t. Tirsdag og torsdag, og langtur søndag.",
      coverPhotoId: "b-ph-boc2",
      venueIds: ["b-bekkestua", "b-kaffebrenneriet"],
      description:
        "Bakkeintervaller, lagtempo og rulle, på begge sider av fjorden. Målet for 2026 er Vätternrunden med over 37 km/t i snitt, med Enebakk Rundt og Randsfjorden Rundt som oppkjøring.",
      seasonFocus: "Vätternrunden",
      externalLinks: spond("BOC Landevei i Spond", "SKUOD"),
    }),
    node({
      id: "b-boc3",
      memberCount: 102, // the club's Spond list, November 2026
      // The two groups for newcomers: the second action is the riding rules, not the terminliste (the yellow one is still «Prøv en trening»).
      heroActions: {
        primary: { label: "Regler for gruppekjøring", href: "#gruppekjoring" },
        secondary: { label: "Prøv en trening", href: "#forste-trening" },
      },
      externalLinks: spond("BOC Landevei i Spond", "SKUOD"),
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      firstTraining: { pace: "27–30 km/t", distance: "Typisk 40–60 km" },
      parentId: "b-landevei",
      kind: "team",
      /* BOC T-O rides at BOC 3's level and sometimes trains with it, but is its own group with its own goal, Trondheim–Oslo
         (b-boc-to below, reached from here and kept out of the finder). The two pages say what tells them apart. */
      name: "BOC 3",
      slug: "boc-3",
      ageLabel: "Fra 17 år",
      ageRange: [17, 99],
      simpleSchedule: true,
      breaks: [{ label: "Fellesferie, ingen fellestreninger", from: on(7, 1), to: on(7, 31) }],
      summary: "27–30 km/t. Tirsdag og torsdag, og langtur søndag. Vil du sykle Trondheim–Oslo, se BOC T-O.",
      description:
        "En stabil gjeng erfarne ryttere med god tone. Gruppa sykler Tyrifjorden Rundt og Lillehammer–Oslo, har litt mindre fokus på roterende rullekjøring enn BOC T-O, og kjører lange søndagsturer i rolig tempo. Enebakk Rundt og Randsfjorden Rundt kjører vi sammen.",
      seasonFocus: "Tyrifjorden Rundt og Lillehammer–Oslo",
      sections: [threeOrTo("boc3")],
      coverPhotoId: "b-ph-boc3",
      venueIds: ["b-bekkestua", "b-kaffebrenneriet"],
    }),
    node({
      id: "b-boc-to",
      memberCount: 29, // the club's Spond list, November 2026
      // BOC T-O: its own group at BOC 3's level, with Trondheim–Oslo as the goal. Not in the finder (see threeOrTo above).
      parentId: "b-landevei",
      kind: "team",
      name: "BOC T-O",
      slug: "boc-t-o",
      outsideFinder: true,
      // The same level as BOC 3, so the menu says its pace; «Langdistanse» says what the group is for.
      firstTraining: { pace: "27–30 km/t" },
      menuTag: "Langdistanse",
      ageLabel: "Fra 17 år",
      ageRange: [17, 99],
      summary: "Sykler Trondheim–Oslo. Samme nivå som BOC 3, men mer rullekjøring. Trener ofte for seg selv, noen ganger med BOC 3.",
      description:
        "BOC T-O er gruppa for deg som skal sykle Trondheim–Oslo. Alle kan bli med, men du forplikter deg til å sykle rittet: det er poenget med gruppa. Nivået er som i BOC 3, men BOC T-O sykler mer rullekjøring på trening. Gruppa trener ofte for seg selv, og noen ganger sammen med BOC 3.",
      seasonFocus: "Trondheim–Oslo",
      moreFacts: [
        { value: "27–30 km/t", label: "Tempo" },
        { value: "Langdistanse", label: "Forpliktende: du sykler Trondheim–Oslo" },
      ],
      // The yellow button (secondary) is joining; the other is the choice between the two groups.
      heroActions: {
        primary: { label: "BOC 3 eller BOC T-O?", href: "#boc-3-eller-t-o" },
        secondary: { label: "Slik blir du med", href: "#slik-deltar-du" },
      },
      trainsOnOwn: true,
      hideSections: ["season"],
      joinInfo:
        "Alle kan bli med i BOC T-O, men du forplikter deg til å sykle Trondheim–Oslo. Gruppa trener ofte for seg selv, og noen ganger sammen med BOC 3. Vil du prøve en vanlig fellestrening først, kan du møte opp med BOC 3.",
      participation: {
        title: "Slik blir du med",
        steps: [
          "Meld deg inn i klubben, hvis du ikke allerede er medlem.",
          "Bli med i BOC Landevei i Spond. Alle landeveisgruppene ligger der, og BOC T-O har sin egen undergruppe.",
          "Bli med fordi du vil sykle Trondheim–Oslo. Det er det gruppa er til for.",
        ],
        note: "Alle kan bli med i BOC T-O, men du forplikter deg til å sykle Trondheim–Oslo.",
      },
      sections: [threeOrTo("to")],
      externalLinks: spond("BOC Landevei i Spond", "SKUOD"),
      coverPhotoId: "b-ph-boc3",
    }),
    node({
      id: "b-boc4",
      memberCount: 81, // the club's Spond list, November 2026
      // The two groups for newcomers: the second action is the riding rules, not the terminliste (the yellow one is still «Prøv en trening»).
      heroActions: {
        primary: { label: "Regler for gruppekjøring", href: "#gruppekjoring" },
        secondary: { label: "Prøv en trening", href: "#forste-trening" },
      },
      externalLinks: spond("BOC Landevei i Spond", "SKUOD"),
      // The ride on 2 August 2026, in the hero's place as on the Mallorca page: a silent copy of the film (1280 × 720, H.264, about 40 MB, no sound track, the first five seconds cut; the original is kept out of git).
      heroVideo: { src: "/video/boc4.mp4", poster: "/video/boc4-poster.jpg", label: "Film fra BOC4-turen 2. august 2026" },
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      firstTraining: {
        pace: "24–27 km/t, rolig tempo",
        distance: "Typisk 40–60 km",
        bring: "Landeveissykkel, hjelm og noe å drikke.",
        keepUp: "Ingen blir sykla av, og ingen sykler alene hjem.",
      },
      parentId: "b-landevei",
      kind: "team",
      name: "BOC 4",
      slug: "boc-4",
      ageLabel: "Fra 17 år",
      ageRange: [17, 99],
      simpleSchedule: true,
      breaks: [{ label: "Fellesferie, ingen fellestreninger", from: on(7, 1), to: on(7, 31) }],
      summary: "24–27 km/t, rolig tempo og ingen som blir sykla av. Tirsdag og torsdag, og langtur søndag.",
      description:
        "Klubbens innstegsgruppe, for deg som er ny på landevei eller vil sykle sosialt, og for erfarne som er fornøyd med moderat fart. Vi legger særlig til rette for at kvinner skal kunne sykle med oss, og vi starter sesongen med rulleopplæring. Vi stopper for kaffe, og ingen sykler alene hjem.",
      joinInfo:
        "Møt opp på Bekkestua torg en tirsdag eller torsdag kl. 18.00, eller på søndagsturen fra Sandvika, og sjekk Spond for endringer. Du trenger landeveissykkel, hjelm og noe å drikke.",
      coverPhotoId: "b-ph-boc4",
      venueIds: ["b-bekkestua", "b-kaffebrenneriet"],
    }),
    /* The two youth groups on the road sit under one heading rather than
       beside BOC 1–4: a parent looking for somewhere to put a fourteen-year-
       old should find one door, not two groups they have to compare. The
       groups themselves stay separate, because the training is. */
    node({
      id: "b-landevei-ung",
      firstTraining: {
        signUp: "Kontakt gruppelederen før første trening, så får du nærmere informasjon i Spond.",
        spondFirstTime: "",
        keepUp: "Ingen blir forlatt. En trener følger uansett med den som ikke henger med.",
      },
      parentId: "b-landevei",
      kind: "ageGroup",
      name: "Barn og ungdom",
      slug: "barn-og-ungdom",
      ageLabel: "13–18 år",
      ageRange: [13, 18],
      summary: "Ungdom og junior på landevei, med egne treninger og egen plan.",
      description:
        "Ungdomsgruppa og juniorgruppa trener hver for seg, men hører sammen: ungdom fra det året de fyller 13, junior fra 17. Begge møtes i Bærum Idrettspark, og begge kjører ritt for klubben gjennom sesongen.",
      coverPhotoId: "b-ph-junior",
      venueIds: ["b-idrettspark"],
      sections: [
        {
          id: "samarbeid",
          eyebrow: "Samarbeid",
          title: "Sammen med BSV Triatlon",
          blocks: [
            p(
              "BOCs tilbud for ungdom som vil sykle landevei har ikke vært aktivt de siste årene. Det vil vi gjøre noe med, og som et ledd i det har vi inngått et samarbeid med triatlongruppa i Bærumsvømmerne (BSV).",
            ),
            p(
              "BOC-ungdom mellom 13 og 23 år kan bli med BSV Triatlon på intervalløkter, teknikk og langtur (cirka to timer). Opplegget varierer mellom sommer og vinter. BOC-utøvere settes på BSV Triatlons treningsgruppe i Spond, så de får beskjed om øktene.",
            ),
            h("Vinter"),
            ul(
              "Tirsdager kl. 18.00–18.20: innendørs (spinning på Gnist Gjettum).",
              "Annenhver torsdag kl. 20.00 og annenhver fredag kl. 18.30: løpsintervaller og styrke i Bærum Idrettspark.",
            ),
            h("Sommer"),
            ul(
              "Tirsdager kl. 18.00–19.30: sykkelintervaller og sykkelteknikk, start fra Bærum Idrettspark.",
              "Fredager kl. 18.00–20.00: langtur på sykkel, start fra Bærum Idrettspark.",
            ),
            h("Medlemskap, lisens og pris"),
            p(
              "Du må ha betalt medlemskap i egen klubb, BSV eller BOC, og aktiv lisens. Lisens er gratis for barn og ungdom til og med 19 år, men må registreres for å være gyldig. I tillegg betaler du treningskontingent for landbasert trening: 850 kr per semester (seks måneder), eller 150 kr per måned. Prisene er fra 2024 og indeksreguleres, så spør om dagens pris.",
            ),
            h("Utstyr"),
            ul("Tirsdager: hvilken som helst sykkel og sykkelhjelm.", "Fredager: gravel- eller landeveissykkel og sykkelhjelm.", "Klubbene har et par sykler som kan leies."),
            h("Kontakt"),
            ul(
              [text("BSV Triatlon: Gunhild Berntsen, "), a("gunhild@barumsvommerne.no", "mailto:gunhild@barumsvommerne.no"), text(", telefon 900 80 676.")],
              [text("BOC: Christian Adriaenssens, "), a("christian_adriaenssens@hotmail.com", "mailto:christian_adriaenssens@hotmail.com"), text(", telefon 480 88 568.")],
              [a("Spond-gruppa for tilbudet", "https://group.spond.com/SNBAU")],
            ),
          ],
        },
      ],
    }),
    node({
      id: "b-ungdom",
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      parentId: "b-landevei-ung",
      kind: "team",
      name: "Ungdom",
      slug: "ungdom",
      ageLabel: "13–16 år",
      ageRange: [13, 16],
      summary: "Intervaller tirsdag og langtur fredag, sammen med BSV Triatlon.",
      description:
        "Ungdomsgruppa drives sammen med BSV Triatlon i Bærumsvømmerne: BOC-ungdom fra 13 til 23 år kan bli med på deres intervalløkter, teknikk og langturer, og står i treningsgruppa deres i Spond. Om vinteren er det innendørs sykling på Gnist Gjettum og løping og styrke i idrettsparken.",
      joinInfo:
        "I 2024 var treningsavgiften 850 kr per halvår eller 150 kr i måneden. Den indeksreguleres, så spør treneren om dagens pris. Du trenger sykkel og hjelm; resten avtaler vi. Ta kontakt med treneren, så blir du lagt til i Spond-gruppa.",
      coverPhotoId: "b-ph-junior",
      venueIds: ["b-idrettspark", "b-gnist"],
      externalLinks: spond("BOC Landevei i Spond", "SKUOD"),
    }),
    node({
      id: "b-junior",
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      firstTraining: { bring: "Sykkel og hjelm." },
      parentId: "b-landevei-ung",
      kind: "team",
      name: "Junior",
      slug: "junior",
      ageLabel: "17–18 år",
      ageRange: [17, 18],
      summary: "For ryttere som satser på ritt, med egen plan gjennom sesongen.",
      coverPhotoId: "b-ph-junior",
      venueIds: ["b-idrettspark"],
      externalLinks: spond("BOC Landevei i Spond", "SKUOD"),
    }),

    /* ── Terreng ────────────────────────────────────────────────────────── */
    node({
      id: "b-terreng",
      firstTraining: {
        bring: "Sykkel og hjelm.",
        keepUp: "Du blir ikke kjørt fra. Går det for fort, samler vi gruppa, og i verste fall avtaler vi at det er greit at du sykler hjem på egen hånd.",
        // Terreng's groups are led by a «Gruppeleder» (leadTitle on the sport).
        arrive: "Kom gjerne 5–10 minutter før, så rekker du å hilse på gruppelederen før vi sykler. Vi starter til oppsatt tid.",
      },
      levelOptions: {
        ny: { label: "Ny på sti", hint: "Du har syklet lite i terrenget" },
        litt: { label: "Sykler grusvei og enkle stier", hint: "Du har syklet en del, men lite på teknisk sti" },
        aktiv: { label: "Vant til teknisk sti", hint: "Du sykler røtter, stein og bratte partier, og trener jevnlig" },
      },
      parentId: "b-sykkel",
      kind: "discipline",
      name: "Terreng",
      slug: "terreng",
      summary: "Barn, unge, turgruppe, seniorgruppe og downhill.",
      description:
        "Terrenggruppene sykler på stiene i Vestmarka, på Eineåsen og rundt Kolsås. Vi legger vekt på teknikk og trygg kjøring før fart, og arrangerer spesialtreninger og turer gjennom sesongen. I uke 33 holder vi terrengsykkelskole for 9–13 år, åpen også for andre klubber og for dem uten klubbbakgrunn.",
      coverPhotoId: "b-ph-terreng",
      venueIds: ["b-eineasen", "b-vestmarka", "b-kolsas"],
    }),
    node({
      id: "b-terrengskolen",
      externalLinks: spond("BOC Terreng Barn og Ungdom i Spond", "XRVJM"),
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      firstTraining: {
        bring: "Sykkel, hjelm (uten unntak), en sykkelslange og drikke.",
        signUp: "Meld deg i Spond først, så får du beskjed om tid og sted.",
        trial: "Du kan prøve en eller to ganger før du melder deg inn, men registrer deg i Spond først. Det gir oss oversikt, hjelper oss å planlegge, og dekker forsikringen.",
        keepUp: "Ingen blir forlatt. En trener følger uansett med den som ikke henger med.",
      },
      parentId: "b-terreng",
      kind: "team",
      name: "Terreng Rekrutt",
      slug: "terreng-rekrutt",
      ageLabel: "6–9 år",
      ageRange: [6, 9],
      summary: "Barn 6–9 år på sti, med mestring og moro i fokus. Mandager 18.00–19.30.",
      description:
        "Rekruttgruppa er for barn mellom 6 og 9 år som vil sykle terreng i Bærum. Gruppa deles ofte i to etter alder, omtrent 6–8 og 8–10 år, men vi justerer etter erfaring og ferdighet. Fokuset er mestring og å ha det gøy.",
      joinInfo: "Du kan prøve en eller to ganger før du melder deg inn, men registrer deg i Spond først. Hjelm er påbudt.",
      contactNote: "Du kan også sende e-post til bocterreng@gmail.com, men Spond er den beste veien.",
      sections: TERRENG_UNGE_SECTIONS,
      breaks: [{ label: "Sommerferie, ingen treninger", from: on(6, 20), to: on(8, 16) }],
      coverPhotoId: "b-ph-join",
      venueIds: ["b-eineasen"],
    }),
    node({
      id: "b-terreng-barn",
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      firstTraining: {
        bring: "Sykkel, hjelm (uten unntak), en sykkelslange og drikke.",
        signUp: "Meld deg i Spond først, så får du beskjed om tid og sted.",
        trial: "Du kan prøve en eller to ganger før du melder deg inn, men registrer deg i Spond først. Det gir oss oversikt, hjelper oss å planlegge, og dekker forsikringen.",
        keepUp: "Ingen blir forlatt. En trener følger uansett med den som ikke henger med.",
      },
      parentId: "b-terreng",
      kind: "team",
      name: "Terreng 10+",
      slug: "terreng-10-pluss",
      ageLabel: "Fra 10 år",
      ageRange: [10, 19],
      summary: "Fra 10 år, i undergrupper etter alder og ferdighet. Mandager og torsdager 18.00–19.30.",
      description:
        "Terreng 10+ er for deg fra 10 år som vil sykle terreng i Bærum. Vi deler oss i undergrupper etter alder og ferdighet, omtrent 10–12, 12–14 og fra 15 år, og inndelingen er veiledende. En 14-åring som ikke har syklet i klubb før, havner ikke nødvendigvis i den eldste gruppa fra start. På mandager er det litt mer teknikktrening, og på torsdager er det mer tur på sti.",
      joinInfo: "Du kan prøve en eller to ganger før du melder deg inn, men registrer deg i Spond først. Hjelm er påbudt.",
      contactNote: "Du kan også sende e-post til bocterreng@gmail.com, men Spond er den beste veien.",
      sections: TERRENG_UNGE_SECTIONS,
      breaks: [{ label: "Sommerferie, ingen treninger", from: on(6, 20), to: on(8, 16) }],
      coverPhotoId: "b-ph-genus-open-04948",
      venueIds: ["b-vestmarka", "b-eineasen"],
      externalLinks: spond("BOC Terreng Barn og Ungdom i Spond", "XRVJM"),
    }),
    node({
      id: "b-downhill",
      externalLinks: spond("BOC Utfor og Enduro i Spond", "ABYAW"),
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      // From 13 and up, so neither the adults' nor the children's answer fits as it stands.
      firstTraining: { keepUp: "" },
      parentId: "b-terreng",
      kind: "team",
      name: "Downhill – Enduro",
      slug: "downhill-enduro",
      ageLabel: "Fra 13 år",
      ageRange: [13, 99],
      summary: "Utfor og enduro, med fellesturer til Drammen og Hafjell.",
      description: "Gruppa trener teknikk i bakkene rundt Bærum og reiser sammen til løp i Norgescupen i utfor.",
      league: "Norgescup utfor",
      coverPhotoId: "b-ph-terreng",
      venueIds: ["b-kolsas"],
    }),
    node({
      id: "b-terreng-tur",
      externalLinks: spond("Terreng/Gravel i Spond", "ILDWY"),
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      parentId: "b-terreng",
      kind: "team",
      name: "Terreng Tur",
      slug: "terreng-tur",
      ageLabel: "Fra 17 år",
      ageRange: [17, 99],
      summary: "Rolige turer på sti og grusvei, med kaffestopp. Torsdager.",
      coverPhotoId: "b-ph-mallorca-forest",
      venueIds: ["b-vestmarka"],
    }),
    node({
      id: "b-terreng-senior",
      externalLinks: spond("Terreng/Gravel i Spond", "ILDWY"),
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      parentId: "b-terreng",
      kind: "team",
      name: "Terreng Senior",
      slug: "terreng-senior",
      ageLabel: "Fra 17 år",
      ageRange: [17, 99],
      summary: "Høyere tempo på sti, og ritt i terrengkarusellen. Onsdager.",
      coverPhotoId: "b-ph-tyrifjorden-rundt",
      venueIds: ["b-kolsas", "b-vestmarka"],
    }),

    /* ── BMX ────────────────────────────────────────────────────────────── */
    node({
      id: "b-bmx",
      sections: BMX_RACE_SECTIONS,
      // Newcomers start with a recruit day (bmxParticipation), not an ordinary session.
      newcomersStartElsewhere: true,
      /* From bmxParticipation: a recruit day first, then membership and a licence. */
      firstTraining: {
        signUp: "Vil du prøve BMX, meld deg på en rekruttdag i Spond.",
        bring:
          "Til rekruttdagen har klubben noe utstyr til utlån. Til fast trening trenger du BMX-racingsykkel, helhjelm med visir og hakebeskytter, langermet trøye og bukse, sko med flat såle og sykkelhansker.",
        trial: "Du kan prøve på en rekruttdag. Vil du trene fast, melder du deg inn i BOC og skaffer lisens fra Norges Cykleforbund, som er gratis til og med 12 år.",
      },
      parentId: "b-sykkel",
      kind: "discipline",
      name: "BMX",
      slug: "bmx",
      summary: "71 medlemmer fra fem år, med trening og løp for alle nivåer.",
      description:
        "BMX racing er en olympisk disiplin som kjøres på spesialbygde baner på 300–400 meter. Sporten kombinerer fart, spenning og tekniske ferdigheter. BOC trener i Bærum Sykkelpark fra april til oktober eller november, og deltar i lokale, regionale og nasjonale løp som Regionscup, Succé Cup og NM. Gruppe 1, 2 og 3 er hovedgruppene, delt etter alder. Ryttere som er gamle nok og vil ha større utfordringer, kan også bli med på treninger sammen med andre klubber i regionen. Spør trenerne om dette.",
      coverPhotoId: "b-ph-bmx-air",
      venueIds: ["b-sykkelpark"],
      season: "April–oktober/november",
      externalLinks: [
        { kind: "web", label: "Se BMX under Paris 2024", url: "https://www.youtube.com/watch?v=AIeimpCYXfE" },
        { kind: "web", label: "Utstyrguide", url: "https://www.baerumock.no/contentcategory/948569515" },
        { kind: "web", label: "BOC BMX på Facebook", url: BMX_FACEBOOK },
        { kind: "web", label: "Intern Facebook-gruppe", url: "https://www.facebook.com/groups/bocbmxintern/" },
        { kind: "web", label: "Bli medlem", url: "https://www.baerumock.no/contentcategory/948554353" },
        { kind: "web", label: "BMX hos Norges Cykleforbund", url: "https://sykling.no/bmx/" },
      ],
    }),
    node({
      id: "b-bmx-rekrutt",
      memberCount: 9, // the club's Spond list, November 2026
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      parentId: "b-bmx",
      kind: "team",
      name: "Gruppe 1",
      slug: "rekrutt",
      // The groups follow the club's own list in Spond (BOC BMX), which names them by year of birth.
      ageLabel: "Født 2019 og yngre",
      ageRange: [5, 7],
      summary: "Tirsdag og torsdag kl. 18.00–19.00 i Bærum Sykkelpark.",
      joinInfo: "Vil du prøve BMX, kan du bli med på en rekruttdag. Påmelding skjer via Spond, og klubben har noe utstyr til utlån.",
      participation: bmxParticipation(800),
      coverPhotoId: "b-ph-bmx-gruppe1",
      venueIds: ["b-sykkelpark"],
      externalLinks: [...spond("BOC BMX i Spond", "AHBTC"), { kind: "web", label: "NCF-lisens", url: "https://sykling.no/lisens/" }],
    }),
    node({
      id: "b-bmx-racing",
      memberCount: 22, // the club's Spond list, November 2026
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      parentId: "b-bmx",
      kind: "team",
      name: "Gruppe 2",
      slug: "racing",
      ageLabel: "Født 2015–2018",
      ageRange: [8, 11],
      summary: "Tirsdag og torsdag kl. 18.00–19.15 i Bærum Sykkelpark.",
      league: "Regionscup, Succé Cup og NM",
      participation: bmxParticipation(1500),
      coverPhotoId: "b-ph-bmx-start",
      venueIds: ["b-sykkelpark"],
      externalLinks: [...spond("BOC BMX i Spond", "AHBTC"), { kind: "web", label: "NCF-lisens", url: "https://sykling.no/lisens/" }],
    }),
    node({
      id: "b-bmx-voksen",
      memberCount: 11, // the club's Spond list, November 2026
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      parentId: "b-bmx",
      kind: "team",
      name: "Gruppe 3",
      slug: "gruppe-3",
      ageLabel: "Født 2014 og eldre",
      ageRange: [12, 99],
      summary: "Tirsdag og torsdag kl. 19.00–20.30 i Bærum Sykkelpark.",
      // The chair, 8 November 2026: the oldest riders can train with other clubs in the region. No times or partners are given.
      description:
        "Den eldste aldersgruppen i BMX trener tirsdag og torsdag kl. 19.00–20.30 i Bærum Sykkelpark. Ryttere som er gamle nok og vil ha større utfordringer, kan også bli med på treninger sammen med andre klubber i regionen. Spør trenerne om dette.",
      league: "Regionscup, Succé Cup og NM",
      participation: bmxParticipation(2500),
      coverPhotoId: "b-ph-bmx-berm",
      venueIds: ["b-sykkelpark"],
      externalLinks: [...spond("BOC BMX i Spond", "AHBTC"), { kind: "web", label: "NCF-lisens", url: "https://sykling.no/lisens/" }],
    }),

    /* The rest of BOC BMX's groups in Spond (November 2026): cruisers and parents riding, and the girls' group. «BMX 10-pluss»
       is no longer offered (the chair, November 2026): it has not been active for some years, and the club has been offered
       something at regional level instead; its members belong to Gruppe 3 and the others. Times, prices and texts are not given yet, so they say only what the club's list says;
       the pictures are placeholders from the other BMX groups. The coaches' and activity leaders' group in Spond (12 members)
       is internal and has no page here; they are on the groups' pages as contacts. */
    node({
      id: "b-bmx-cruisere",
      memberCount: 5, // the club's Spond list, November 2026
      parentId: "b-bmx",
      kind: "team",
      name: "Cruisere og foreldresykling",
      slug: "cruiser",
      ageLabel: "Voksne",
      ageRange: [18, 99],
      summary: "BMX med 26-tommers hjul for voksne, mange av dem foreldre til barna som trener.",
      description:
        "Cruiser er en BMX med 26-tommers hjul i stedet for 24, og dermed mer komfortabel for oss som er litt oppe i årene. De fleste i gruppen er fedre med pågangsmot nok til å prøve seg på banen mens barna trener. De ivrigste konkurrerer også i Regionscup og Norgescup, og noen til og med i NM.",
      coverPhotoId: "b-ph-bmx-air",
      venueIds: ["b-sykkelpark"],
      externalLinks: [...spond("BOC BMX i Spond", "AHBTC")],
    }),
    node({
      id: "b-bmx-jente",
      memberCount: 6, // the club's Spond list, November 2026
      parentId: "b-bmx",
      kind: "team",
      name: "Jentegruppa",
      slug: "jentegruppa",
      ageLabel: "For jenter",
      ageRange: [5, 99],
      summary: "Ekstragruppe for jenter, i tillegg til Gruppe 1, 2 og 3.",
      description:
        "Jentene trener sammen med de andre i Gruppe 1, 2 og 3, etter alder. Jentegruppa kommer i tillegg, for de som vil ha egne arrangementer bare for jenter. Du blir altså ikke med bare i denne gruppen: start i aldersgruppen som passer deg, og bli med her også.",
      firstTraining: {
        signUp: "Du starter i Gruppe 1, 2 eller 3 etter alder. Jentegruppa er et tillegg, så det er ikke noen egen prøvetrening her.",
        bring: "",
        trial: "",
        spondFirstTime: "",
      },
      coverPhotoId: "b-ph-bmx-start",
      venueIds: ["b-sykkelpark"],
      externalLinks: [...spond("BOC BMX i Spond", "AHBTC")],
    }),

    /* ── Banesykling ─────────────────────────────────────────────────────── */
    node({
      id: "b-bane",
      parentId: "b-sykkel",
      kind: "discipline",
      name: "Banesykling",
      slug: "banesykling",
      summary: "Kurs og banetrening i Velodromen i Asker hele året, for ungdom og voksne.",
      description:
        "Banegruppa sykler i Velodromen i Asker gjennom hele året, på fastnavssykler på en overbygd bane. Nye starter med introkurs og kan deretter ta A1-akkreditering, som gir tilgang til åpne timer og organisert trening. Sykkel og hjelm kan lånes på kurs.",
      joinInfo:
        "Banesykling krever kurs: nye starter med introkurs før A1-baneakkreditering. Kursene publiseres i Spond-gruppen BOC Velodrom, og banesykkel og hjelm lånes på kurset.",
      coverPhotoId: "b-ph-bane",
      venueIds: ["b-velodromen"],
    }),
    node({
      id: "b-banegruppa",
      memberCount: 17, // the club's Spond list, November 2026
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      // Newcomers start with an intro course (velodromParticipation).
      newcomersStartElsewhere: true,
      firstTraining: {
        signUp: "Start med et introkurs. Kursdatoer og påmelding står i BOC Velodrom-gruppen i Spond.",
        bring: "Sjekk Spond for utstyr. Medlemstilbudene har hatt sykkel, hjelm og eventuelle sko med i egenandelen.",
        trial: "Kursdato, pris og medlemspris står i BOC Velodrom-gruppen i Spond.",
      },
      parentId: "b-bane",
      kind: "team",
      name: "Banegruppa",
      slug: "banegruppa",
      ageLabel: "Fra 13 år",
      ageRange: [13, 99],
      summary: "Introkurs, A1-akkreditering og organiserte økter i Velodromen i Asker. Lånesykler til nye.",
      description:
        "BOC-medlemmer kan delta på rabatterte kurs i Velodromen. Introkurset gir en trygg innføring i fastnavssykkelen, banen og grunnleggende kjøreregler. Bestått introkurs er krav før A1-baneakkreditering, som åpner for åpne timer og organisert trening.",
      joinInfo:
        "Registrer deg i Spond-gruppen BOC Velodrom med kode OHNOO og meld deg på arrangementet der. Påmelding via velodromen.no er ikke nødvendig for kurs klubben organiserer i Spond.",
      announcement: {
        eyebrow: "Neste banekurs",
        title: "Dato og ledige plasser publiseres i Spond.",
        text: "Bli med i gruppen BOC Velodrom for å se neste introkurs og A1-kurs. Påmelding skjer direkte på kursarrangementet i Spond.",
        href: VELODROM_SPOND,
        linkLabel: "Se neste kurs og meld deg på",
      },
      participation: velodromParticipation,
      coverPhotoId: "b-ph-bane",
      venueIds: ["b-velodromen"],
      externalLinks: [{ kind: "spond", label: "BOC Velodrom i Spond", url: VELODROM_SPOND }],
    }),

    /* ── Triatlon ──────────────────────────────────────────────────────────
       From årsmøtepapirene 2026: a group that has been quiet for some years,
       with interest picking up again, and the club's agreement with the
       triathlon group in Bærumsvømmerne (BSV). One group, so the branch page
       forwards to it (org.soleGroup). No weekly sessions are published yet,
       so the page has none. */
    node({
      id: "b-triatlon",
      parentId: "b-sykkel",
      kind: "discipline",
      name: "Triatlon",
      slug: "triatlon",
      summary: "Svømming, sykling og løping, i samarbeid med triatlongruppa i Bærumsvømmerne.",
      description:
        "Triatlon i Bærum: svømming, sykling og løping. BOC er medlem av Norges Triatlonforbund, og triatlongruppa samarbeider med triatlongruppa i Bærumsvømmerne (BSV).",
    }),
    node({
      id: "b-triatlongruppa",
      memberCount: 17, // the club's Spond list, November 2026
      parentId: "b-triatlon",
      kind: "team",
      name: "Triatlongruppa",
      slug: "triatlongruppa",
      ageLabel: "Voksne",
      ageRange: [18, 99],
      summary: "Triatlon i Bærum: svømming, sykling og løping. Gruppa er på vei opp igjen, og samarbeider med Bærumsvømmerne.",
      description:
        "BOC er medlem av Norges Triatlonforbund. Triatlongruppa har vært lite aktiv de siste årene, men nå er interessen på vei opp igjen. Gjennom samarbeidet med triatlongruppa i Bærumsvømmerne (BSV) kan BOC-medlemmer trene svømming med elitetrener på kanten og få de samme avtalene som BSV-medlemmer, blant annet på Hundsund bad. Voksne triatleter fra BSV kan sykle sammen med BOC.",
      joinInfo: "Bli med i Spond-gruppa BOC Triatlon med kode XHWFH, så får du beskjed om økter og samlinger.",
      joinGroup: { kind: "spond", label: "Bli med i BOC Triatlon i Spond", url: "https://spond.com/invite/XHWFH" },
      externalLinks: spond("BOC Triatlon i Spond", "XHWFH"),
    }),

    /* ── Innendørs ──────────────────────────────────────────────────────── */
    node({
      id: "b-innendors",
      parentId: "b-sykkel",
      kind: "discipline",
      name: "Innendørs",
      slug: "innendors",
      summary: "Spinning og Zwift fra november til mars.",
      description:
        "Når utesesongen er over, holder klubben beina i gang innendørs. Spinningtimene går i Gjønneshallen med klubbens egne instruktører, og på Zwift kjører vi felles intervalløkter mandag og onsdag fra 1. november ut mars.",
      // Zwift's picture leads the page and the menu alike: the programme most of the winter rides on.
      coverPhotoId: "b-ph-zwift",
      identityPhotoId: "b-ph-zwift",
      venueIds: ["b-gjonneshallen", "b-zwift-app"],
    }),
    node({
      id: "b-zwift",
      // Added via /admin/sitater; folded back in here 2026-09-28 after a
      // stale Supabase override was found shadowing this node (see git log).
      quotes: [
        {
          personId: "bp-jakob",
          quote: "Det er veldig givende å kunne bidra til at forskjellige nivåer samles på Zwift, og chatten på Companion-appen underveis bidrar til felleskap og god stemning.",
        },
        { personId: "bp-esten-oversjoen", quote: "Veldig bra med intervall-økter. God variasjon og fint med fast og forutsigbart opplegg." },
      ],
      parentId: "b-innendors",
      kind: "team",
      name: "Zwift",
      slug: "zwift",
      ageLabel: "Fra 15 år",
      ageRange: [15, 99],
      summary: "Felles intervalløkt mandag og onsdag, 1. november ut mars. «Stay together» er på, så alle nivåer kan kjøre sammen.",
      description:
        "Jakob Jølstad inviterer til Meetups i Zwift, og vi kjører samme intervalløkt samtidig med «Stay together» slått på. Da holder alle følge i gruppa uansett watt, så ingen trenger å føle at de sinker noen.",
      joinInfo:
        "Meld deg på i Spond-gruppa BOC Zwifters, og velg «I'm a member» selv om du ikke har meldt deg inn i BOC ennå. Følg så stegene under «Slik blir du med på Zwift», så får du Meetup-invitasjonen fra Jakob Jølstad i Zwift Companion.",
      // Spond group code LFODS (årsmøtepapirene 2026).
      joinGroup: { kind: "spond", label: "Meld deg på i Spond", url: "https://spond.com/invite/LFODS" },
      participation: {
        title: "Slik blir du med på Zwift",
        steps: [
          "Åpne Zwift Companion, søk etter Jakob Jølstad og velg Følg.",
          "Når invitasjonen vises på startsiden i Companion, åpner du den og velger Going. Lagre eventuelt en påminnelse.",
          "Start Zwift i god tid, koble til rulle eller wattmåler og gå inn i en valgfri verden før økten begynner.",
          "Godta meldingen om å bli med i Meetup når den vises. Fortsett å tråkke for å bli med gruppen når «Keep Everyone Together» er aktivert.",
        ],
        note: "Meetupen bruker «Keep Everyone Together»: ulik watt går fint, men ryttere som slutter å tråkke kan falle av gruppen.",
        /* The same path as the group's presentation (/presentasjon/zwift-2025-26),
           one step at a time with its screenshots from Zwift Companion. */
        wizard: [
          {
            title: "Meld deg på i Spond",
            text: "Meld deg på selve økta i Spond, så vet jeg om du skal ha en Meetup-invitasjon. Det gjør du hver gang, ikke bare første gang.",
            points: ["Åpne økta i Spond-gruppa", "Trykk «Attending»"],
            spond: true,
            images: [{ ...screenshot(spondZwiftEvent), alt: "Spond: økta «Mandagsøkt Zwift» med Attending/Decline, og 66 uten svar" }],
          },
          {
            title: "Gjør klar utstyret",
            text: "Alle nivåer kjører sammen, så du trenger ikke være i form. Du trenger bare det som skal til for å sykle på Zwift hjemme.",
            points: ["En Zwift-konto med abonnement (ca. 250 kr/mnd)", "En smartrulle eller en wattmåler på sykkelen", "Zwift Companion-appen på telefonen"],
            link: { label: "Zwifts egen startguide for smartruller", url: "https://www.zwift.com/eu/zwift-ready-smart-trainers" },
            images: [{ ...screenshot(zwiftSetup), alt: "Rytter i BOC-drakt monterer sykkelen på en smartrulle (Wahoo), klar til å kjøre Zwift hjemme" }],
            appLink: {
              name: "Zwift Companion",
              icon: screenshot(zwiftCompanionIcon),
              iosUrl: "https://apps.apple.com/us/app/zwift-companion/id934083691",
              androidUrl: "https://play.google.com/store/apps/details?id=com.zwift.android.prod",
            },
          },
          {
            title: "Følg gruppelederen",
            text: "Meetup-invitasjoner kan bare sendes til dem som følger arrangøren, så dette må være gjort før økten settes opp.",
            points: ["Åpne Zwift Companion og trykk More", "Velg Find Zwifters", "Søk etter «Jakob Jølstad» og trykk følg-knappen"],
            images: [
              { ...screenshot(companionMenu), alt: "Zwift Companion: More nederst til høyre, og Find Zwifters i menyen" },
              { ...screenshot(companionSearch), alt: "Zwift Companion: søk etter Jakob Jølstad og følg-knappen" },
            ],
          },
          {
            title: "Godta invitasjonen",
            text: "Før hver økt får du en invitasjon til Meetupen. Godta den, så står du på lista.",
            points: ["Trykk Events", "Velg Meetups og finn økta under «Your Meetups»", "Åpne den og trykk på haken"],
            images: [
              { ...screenshot(companionMeetups), alt: "Zwift Companion: Events, Meetups og invitasjonen under Your Meetups" },
              { ...screenshot(companionAccept), alt: "Zwift Companion: Meetup-invitasjonen med grønn hake for å godta" },
            ],
          },
          {
            title: "Bli med når økten starter",
            text: "Start Zwift i god tid og koble til rulla eller wattmåleren.",
            points: [
              "Logg på Zwift",
              "Meetupen ligger under «For you» på startsiden",
              "Gå inn på den og vent på start",
              "Fortsett å tråkke: med «Keep Everyone Together» holder du følge uansett watt",
            ],
            images: [{ ...screenshot(zwiftScreenHome), alt: "Zwift: startsiden, med «Jakob Jølstad's Meetup» markert i gult under «For you»" }],
          },
          {
            title: "Velg dagens intervalløkt",
            text: "Alle kjører samme workout. Hvilken står i meldingen fra gruppelederen i Meetupen og i beskrivelsen av dagens økt.",
            points: ["Stå klar med sykkelen i Meetupen og trykk Menu", "Velg Workouts", "Finn økta som står i meldingen, velg den og trykk Workout"],
            browse: true,
            images: [
              {
                ...screenshot(zwiftScreenMeetup),
                alt: "Zwift: i Meetupen, med meldingen fra gruppelederen om hvilken økt som skal kjøres, og en pil mot Menu nederst til venstre",
              },
              { ...screenshot(zwiftScreenMenu), alt: "Zwift: menyen, med Workouts øverst i kolonnen til høyre" },
              { ...screenshot(zwiftScreenTraining), alt: "Zwift: Training-vinduet med økta «Chase the Chaise» valgt i lista, og Workout-knappen nederst" },
            ],
          },
        ],
        wizardDone: { label: "Se presentasjonen", href: "/presentasjon/zwift-2025-26" },
      },
      coverPhotoId: "b-ph-zwift",
      venueIds: ["b-zwift-app"],
      hideSections: ["terminliste", "season"],
      // Ridden in the evening, often in a dark room: the page is dark too.
      pageTone: "dark",
      // The name is also the platform: «sykler på Zwift», not «i Zwift».
      namePreposition: "på",
      // The white wordmark, for this always-dark page (see OrgNode.titleLogo).
      titleLogo: screenshot(zwiftLogoWhite),
      heroAnchor: "slant",
      heroMobileRatio: 16 / 9,
      video: { src: "/video/zwift-video.mp4", label: "Film fra en Zwift-økt med BOC", width: 2268, height: 1268 },
      heroActions: {
        primary: { label: "Slik kommer du i gang", href: "#slik-deltar-du" },
        secondary: { label: "Les om opplegget", href: "#faste" },
      },
      leadFact: { value: "Intervalltrening", label: "Meetups med workout" },
      seasonFact: { value: "Vintersesongen", label: "November til mars" },
      moreFacts: [{ value: "Alle nivåer", label: "Vi bruker «Keep together», så alle henger med" }],
      recommendFirst: true,
      externalLinks: [
        { kind: "web", label: "Presentasjon: Zwift med BOC, sesongen 2025/26", url: "/presentasjon/zwift-2025-26" },
        { kind: "web", label: "Presentasjon: Zwift-treningsplan, ti økter", url: "/presentasjon/zwift-treningsplan" },
      ],
    }),
    node({
      id: "b-spinning",
      // Written for the prototype (example): invented riders and parents, never the club's real members.
      firstTraining: { arrive: "10 minutter før, så hjelper instruktøren deg å stille inn sykkelen.", trial: "Timene er gratis for medlemmer." },
      parentId: "b-innendors",
      kind: "team",
      name: "Spinning",
      slug: "spinning",
      ageLabel: "Fra 15 år",
      ageRange: [15, 99],
      summary: "Tirsdager og torsdager fra oktober til mars. Åpent for alle medlemmer.",
      seasonFact: { value: "Vintersesongen", label: "Oktober til mars" },
      joinInfo: "Timene er gratis for medlemmer. Møt opp 10 minutter før, så hjelper instruktøren deg å stille inn sykkelen.",
      coverPhotoId: "b-ph-spinning",
      venueIds: ["b-gjonneshallen"],
      externalLinks: spond("BOC Spinning i Spond", "UCBIE"),
    }),
  ].map((n) => (LEVELS_BY_GROUP[n.id] ? { ...n, levels: LEVELS_BY_GROUP[n.id] } : n));
}

/**
 * Which levels each group welcomes (see lib/levels.ts). The landevei groups
 * step by speed; groups that ride together whatever the watts (Zwift with
 * «Stay together», spinning, bane with loan bikes) take everyone.
 */
const LEVELS_BY_GROUP: Record<string, LevelId[]> = {
  /* Placed on the three-step scale in lib/levels.ts. The road groups are a
     speed ladder, so they are kept narrow and overlapping by one step —
     that is what lets the finder rank BOC 3 above BOC 2 for someone who has
     ridden a bit. Indoor and track welcome everyone, so they list all three. */
  "b-boc1": ["aktiv"],
  "b-boc2": ["aktiv"],
  "b-boc3": ["litt", "aktiv"],
  "b-boc4": ["ny", "litt"],
  "b-ungdom": ["ny", "litt", "aktiv"],
  "b-junior": ["aktiv"],
  "b-terrengskolen": ["ny"],
  "b-terreng-barn": ["ny", "litt"],
  "b-downhill": ["litt", "aktiv"],
  "b-terreng-tur": ["ny", "litt"],
  "b-terreng-senior": ["aktiv"],
  "b-bmx-rekrutt": ["ny", "litt", "aktiv"],
  "b-bmx-racing": ["ny", "litt", "aktiv"],
  "b-bmx-voksen": ["ny", "litt", "aktiv"],
  "b-bmx-cruisere": ["ny", "litt", "aktiv"],
  "b-bmx-jente": ["ny", "litt", "aktiv"],
  "b-banegruppa": ["ny", "litt", "aktiv"],
  "b-spinning": ["ny", "litt", "aktiv"],
  "b-zwift": ["ny", "litt", "aktiv"],
};

/* ── People and users ─────────────────────────────────────────────────── */

/* The site owner's own Strava profile, standing in for the demo riders'
   until real members add theirs (Person.stravaUrl). */
const DEMO_STRAVA = "https://www.strava.com/athletes/2461653";

const person = (p: Omit<Person, "privacy"> & { privacy?: Partial<Person["privacy"]> }): Person => ({
  ...p,
  privacy: { status: "visible", photoConsent: "granted", ...p.privacy },
});

/**
 * Staff and volunteers follow the roles published on the club's own site;
 * riders and guardians are invented for the demo, so no real member's data
 * (least of all a child's) lives in the prototype.
 *
 * One exception: the BMX riders named in the club's own NorgesCup 2026
 * report (b-a-norgescup-bmx), published here in full at the club's say-so.
 * They are real people, so they are ordinary Person records — their names
 * appear only as mentions and can be anonymised like anyone else's. Photo
 * consent is left "unknown": nobody here has recorded it.
 *
 * A second exception: BOC 1's, BOC 2's and BOC 3's riders (October 2026), named by the club. They
 * are «Ikke publiser» with photo consent unknown until an admin decides, the
 * way a Spond import starts.
 */
function people({ d }: SeedCtx): Person[] {
  return [
    person({
      id: "bp-christian",
      firstName: "Christian U.",
      lastName: "Adriaenssens",
      memberships: [{ nodeId: "b-boc", role: "boardChair", title: "Styreleder" }],
      publicContact: { email: "post@baerumock.no", phone: "480 88 568" },
      userId: "bu-christian",
      portraitPhotoId: "b-ph-christian",
    }),
    person({
      id: "bp-silje",
      firstName: "Silje",
      lastName: "Jørgensen",
      memberships: [{ nodeId: "b-boc", role: "generalManager", title: "Nestleder" }],
      publicContact: { email: "post@baerumock.no", phone: "951 78 223" },
    }),
    person({
      id: "bp-erik-haga",
      firstName: "Erik",
      lastName: "Haga",
      memberships: [
        { nodeId: "b-boc2", role: "athlete" },
        { nodeId: "b-boc", role: "generalManager", title: "Styremedlem" },
        { nodeId: "b-boc3", role: "coach", title: "Road Captain" },
      ],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-henrik-munthe",
      firstName: "Henrik",
      lastName: "Munthe",
      memberships: [{ nodeId: "b-boc", role: "generalManager", title: "Styremedlem" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-william-ring-andersen",
      firstName: "William",
      lastName: "Ring-Andersen",
      memberships: [{ nodeId: "b-boc", role: "generalManager", title: "Styremedlem" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-jorgen-kirkelund",
      firstName: "Jørgen",
      lastName: "Kirkelund",
      memberships: [
        { nodeId: "b-boc", role: "generalManager", title: "Styremedlem" },
        { nodeId: "b-downhill", role: "headCoach", title: "Gruppeleder" },
      ],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-petter-thoresen",
      firstName: "Petter",
      lastName: "Thoresen",
      memberships: [
        { nodeId: "b-boc2", role: "athlete" },
        { nodeId: "b-boc", role: "generalManager", title: "Varamedlem" },
      ],
      publicContact: { email: "post@baerumock.no" },
    }),
    /* Kontrollutvalg og valgkomité: tillitsverv, ikke driftskontakter, så de
       får role "volunteer" — samme som andre verv som ikke skal vises i
       kontaktlistene (contactsFor filtrerer på staffRoles). */
    person({
      id: "bp-bjorn-amdal",
      firstName: "Bjørn Kåre",
      lastName: "Amdal",
      memberships: [{ nodeId: "b-boc", role: "volunteer", title: "Kontrollutvalget, leder" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-lisa-axman",
      firstName: "Lisa Christin",
      lastName: "Axman",
      memberships: [{ nodeId: "b-boc", role: "volunteer", title: "Kontrollutvalget" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-jan-nagell",
      firstName: "Jan",
      lastName: "Nagell",
      memberships: [{ nodeId: "b-boc", role: "volunteer", title: "Kontrollutvalget, vara" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-ole-jorgen-kvarsvik",
      firstName: "Ole-Jørgen",
      lastName: "Kvarsvik",
      memberships: [
        { nodeId: "b-boc2", role: "athlete" },
        { nodeId: "b-boc", role: "volunteer", title: "Valgkomité, leder" },
      ],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-stein-arne-lie",
      firstName: "Stein Arne",
      lastName: "Lie",
      memberships: [{ nodeId: "b-boc", role: "volunteer", title: "Valgkomité" }],
      publicContact: { email: "post@baerumock.no" },
      portraitPhotoId: "b-ph-stein-arne-lie",
    }),
    person({
      id: "bp-gunhild-berntsen",
      firstName: "Gunhild",
      lastName: "Berntsen",
      memberships: [
        { nodeId: "b-boc1", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
        { nodeId: "b-boc", role: "volunteer", title: "Valgkomité" },
        { nodeId: "b-triatlongruppa", role: "headCoach", title: "Gruppeleder" },
      ],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-kurt-tryaire-haugen",
      firstName: "Kurt Tryaire",
      lastName: "Haugen",
      memberships: [{ nodeId: "b-boc", role: "volunteer", title: "Valgkomité, vara" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-anders-anker-rasch",
      firstName: "Anders",
      lastName: "Anker-Rasch",
      memberships: [
        { nodeId: "b-terreng", role: "sectionLead", title: "Leder terreng" },
        { nodeId: "b-terrengskolen", role: "headCoach", title: "Gruppeleder" },
        { nodeId: "b-terreng-barn", role: "headCoach", title: "Gruppeleder" },
        { nodeId: "b-terreng-tur", role: "headCoach", title: "Gruppeleder" },
        { nodeId: "b-terreng-senior", role: "headCoach", title: "Gruppeleder" },
      ],
      publicContact: { email: "terreng@baerumock.no" },
      userId: "bu-anders-anker-rasch",
    }),
    person({
      id: "bp-thelia",
      firstName: "Thélia",
      lastName: "Haugen",
      memberships: [{ nodeId: "b-bmx", role: "volunteer", title: "Kommunikasjon og sosiale medier" }],
      publicContact: { email: "post@baerumock.no" },
      userId: "bu-thelia",
    }),
    person({
      id: "bp-terje",
      firstName: "Terje",
      lastName: "Stav",
      memberships: [{ nodeId: "b-bmx", role: "sectionLead", title: "Gruppeleder BMX" }],
      publicContact: { email: "post@baerumock.no", phone: "934 33 476" },
    }),
    person({
      id: "bp-synnove",
      firstName: "Synnøve",
      lastName: "Steinbru",
      memberships: [{ nodeId: "b-bmx", role: "teamManager", title: "Nestleder og medlemsansvarlig" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-jakob",
      firstName: "Jakob",
      lastName: "Jølstad",
      memberships: [{ nodeId: "b-zwift", role: "headCoach", title: "Gruppeleder Zwift" }],
      publicContact: { email: "zwift@baerumock.no" },
      userId: "bu-jakob",
      portraitPhotoId: "b-ph-jakob",
    }),
    /* Named by Jakob (October 2026) from the Genus Open pictures; both agreed to pictures through the sign-up for the race. */
    person({ id: "bp-mikkel-olsson", firstName: "Mikkel", lastName: "Olsson", memberships: [{ nodeId: "b-boc1", role: "athlete" }] }),
    person({ id: "bp-jon-asbjorn-amundsen", firstName: "Jon Asbjørn", lastName: "Amundsen", memberships: [{ nodeId: "b-boc1", role: "athlete" }] }),
    /* Invented volunteers, coaches and riders */
    person({
      id: "bp-gunhild",
      firstName: "Gunhild",
      lastName: "Berg",
      memberships: [
        { nodeId: "b-ungdom", role: "headCoach" },
        { nodeId: "b-junior", role: "headCoach" },
      ],
      publicContact: { email: "ungdom@baerumock.no", phone: "900 80 676" },
      userId: "bu-gunhild",
    }),
    person({
      id: "bp-erik-schmidt",
      firstName: "Erik",
      lastName: "Schmidt",
      memberships: [
        { nodeId: "b-boc2", role: "athlete" },
        { nodeId: "b-boc1", role: "coach", title: "Road Captain" },
      ],
      publicContact: { email: "post@baerumock.no", phone: "995 76 457" },
      portraitPhotoId: "b-ph-erik-schmidt",
    }),
    person({
      id: "bp-franco-maggi",
      firstName: "Franco",
      lastName: "Maggi",
      memberships: [
        { nodeId: "b-boc2", role: "athlete" },
        { nodeId: "b-boc1", role: "coach", title: "Road Captain" },
      ],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-hans-raavand",
      firstName: "Hans",
      lastName: "Raavand",
      memberships: [{ nodeId: "b-boc2", role: "coach", title: "Road Captain" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-esten-oversjoen",
      firstName: "Esten",
      lastName: "Øversjøen",
      memberships: [{ nodeId: "b-boc2", role: "coach", title: "Road Captain" }],
      publicContact: { email: "post@baerumock.no" },
      portraitPhotoId: "b-ph-esten-oversjoen",
    }),
    person({
      id: "bp-reidar-kveine",
      firstName: "Reidar",
      lastName: "Kveine",
      // Leads BOC 3, so he presents it (presenterFor) ahead of the other Road Captains.
      memberships: [{ nodeId: "b-boc3", role: "headCoach", title: "Road Captain" }],
      publicContact: { email: "post@baerumock.no", phone: "986 94 570" },
      portraitPhotoId: "b-ph-reidar-kveine",
    }),
    person({
      id: "bp-steinar-hillestad",
      firstName: "Steinar",
      lastName: "Hillestad",
      memberships: [{ nodeId: "b-boc3", role: "coach", title: "Road Captain" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-trond-vidar-thomson",
      firstName: "Trond Vidar",
      lastName: "Thomson",
      memberships: [
        { nodeId: "b-boc3", role: "athlete" },
        { nodeId: "b-boc4", role: "coach", title: "Road Captain" },
      ],
      publicContact: { email: "post@baerumock.no", phone: "901 60 606" },
      portraitPhotoId: "b-ph-trond-vidar-thomson",
    }),
    person({
      id: "bp-jorgen-lervik-astrom",
      firstName: "Jørgen Lervik",
      lastName: "Åström",
      // Gruppeleder for BOC T-O (the club, 5 November 2026): the head coach is who a group's page presents (presenterFor).
      memberships: [{ nodeId: "b-boc-to", role: "headCoach", title: "Road Captain, Trondheim–Oslo" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-knut-aanonsen",
      firstName: "Knut",
      lastName: "Aanonsen",
      memberships: [{ nodeId: "b-boc-to", role: "coach", title: "Road Captain, Trondheim–Oslo" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-lorenzo-williams",
      firstName: "Lorenzo",
      lastName: "Williams",
      memberships: [
        { nodeId: "b-boc3", role: "athlete" },
        { nodeId: "b-boc4", role: "coach", title: "Road Captain" },
      ],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-heidi",
      firstName: "Heidi",
      lastName: "Wold",
      memberships: [{ nodeId: "b-spinning", role: "coach", title: "Instruktør" }],
      publicContact: { phone: "482 60 137" },
    }),
    person({
      id: "bp-wendy",
      firstName: "Wendy",
      lastName: "Scott",
      memberships: [{ nodeId: "b-bmx-rekrutt", role: "coach", title: "Foreldre- og hjelpetrener" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-kim",
      firstName: "Kim",
      lastName: "Reyes",
      memberships: [{ nodeId: "b-bmx-racing", role: "coach", title: "Foreldre- og hjelpetrener" }],
      publicContact: { email: "post@baerumock.no" },
    }),
    person({
      id: "bp-eystein",
      firstName: "Eystein",
      lastName: "Westgaard",
      memberships: [
        { nodeId: "b-boc2", role: "athlete" },
        { nodeId: "b-banegruppa", role: "coach", title: "Baneansvarlig" },
      ],
      publicContact: { email: "post@baerumock.no", phone: "918 50 044" },
    }),

    /* Riders (invented) */
    person({
      id: "bp-oliver",
      firstName: "Oliver",
      lastName: "Krogh",
      birthYear: 2013,
      memberships: [{ nodeId: "b-terreng-barn", role: "athlete" }],
      guardianUserIds: ["bu-tone"],
    }),
    person({
      id: "bp-mathea",
      firstName: "Mathea",
      lastName: "Fjeld",
      birthYear: 2012,
      memberships: [{ nodeId: "b-bmx-racing", role: "athlete" }],
      guardianUserIds: ["bu-rune"],
      privacy: { photoConsent: "unknown" },
    }),
    person({ id: "bp-noah", firstName: "Noah", lastName: "Stang", birthYear: 2016, memberships: [{ nodeId: "b-terrengskolen", role: "athlete" }], guardianUserIds: ["bu-rune"] }),
    person({ id: "bp-selma", firstName: "Selma", lastName: "Aarnes", birthYear: 2011, memberships: [{ nodeId: "b-ungdom", role: "athlete" }], guardianUserIds: ["bu-tone"] }),
    person({ id: "bp-jonas", firstName: "Jonas", lastName: "Five", birthYear: 2009, memberships: [{ nodeId: "b-junior", role: "athlete" }] }),
    // BOC 1's riders, from the club (Jakob, October 2026): «Ikke publiser» and photo consent unknown until an admin has decided.
    person({
      id: "bp-christoffer-garseg-mork",
      firstName: "Christoffer Garseg",
      lastName: "Mørk",
      memberships: [{ nodeId: "b-boc1", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-ken-are-bod-ostlid",
      firstName: "Ken Are Bod",
      lastName: "Østlid",
      memberships: [{ nodeId: "b-boc1", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-steinar-kristoffersen",
      firstName: "Steinar",
      lastName: "Kristoffersen",
      memberships: [{ nodeId: "b-boc1", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    /* Adult riders in BOC 1 and BOC 2, invented like every rider here, so the
       groups have a membership to show (MemberGrid on the group page). */
    // BOC 2's riders, from the club (Jakob, October 2026). Real people: «Ikke publiser» and photo consent unknown until an admin has decided, as for a Spond import.
    person({
      id: "bp-frode-martinussen",
      firstName: "Frode",
      lastName: "Martinussen",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-erik-sandsbraaten",
      firstName: "Erik",
      lastName: "Sandsbraaten",
      memberships: [
        { nodeId: "b-boc1", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
      ],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-oystein-lilleland",
      firstName: "Øystein",
      lastName: "Lilleland",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-bjorn-intelhus",
      firstName: "Bjørn",
      lastName: "Intelhus",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-trond-aukrust",
      firstName: "Trond",
      lastName: "Aukrust",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-olav-skard",
      firstName: "Olav",
      lastName: "Skard",
      memberships: [
        { nodeId: "b-boc1", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
      ],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-morten-jorve",
      firstName: "Morten",
      lastName: "Jørve",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-ole-morten-thorsvik",
      firstName: "Ole Morten",
      lastName: "Thorsvik",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-tor-habrekke",
      firstName: "Tor",
      lastName: "Håbrekke",
      memberships: [
        { nodeId: "b-boc1", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
      ],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-rune-dalby",
      firstName: "Rune",
      lastName: "Dalby",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-kjetil-martinsen",
      firstName: "Kjetil",
      lastName: "Martinsen",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-havard-olstorn",
      firstName: "Håvard",
      lastName: "Ølstørn",
      memberships: [
        { nodeId: "b-boc1", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
      ],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-slawomir-lyjak",
      firstName: "Slawomir",
      lastName: "Lyjak",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-nils-uchida-zakariassen",
      firstName: "Nils",
      lastName: "Uchida Zakariassen",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-malin-johansen",
      firstName: "Malin",
      lastName: "Johansen",
      memberships: [
        { nodeId: "b-boc1", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
      ],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-jon-even-vale",
      firstName: "Jon Even",
      lastName: "Vale",
      memberships: [
        { nodeId: "b-boc1", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
      ],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-fabien-cohadon",
      firstName: "Fabien",
      lastName: "Cohadon",
      memberships: [
        { nodeId: "b-boc1", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
      ],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-stephan-michal-wold-eide",
      firstName: "Stephan Michal",
      lastName: "Wold Eide",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-kjetil-landmark",
      firstName: "Kjetil",
      lastName: "Landmark",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-eirik-altern",
      firstName: "Eirik",
      lastName: "Altern",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-nils-henrik-mathisen",
      firstName: "Nils-Henrik",
      lastName: "Mathisen",
      memberships: [
        { nodeId: "b-boc3", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
      ],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-anders-eikefjord",
      firstName: "Anders",
      lastName: "Eikefjord",
      memberships: [
        { nodeId: "b-boc3", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
      ],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-vegard-olstorn",
      firstName: "Vegard",
      lastName: "Ølstørn",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-stig-arne-troa",
      firstName: "Stig-Arne",
      lastName: "Trøa",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-thomas-moskeland",
      firstName: "Thomas",
      lastName: "Møskeland",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-ola-rorstad-fossum",
      firstName: "Ola",
      lastName: "Rørstad Fossum",
      memberships: [
        { nodeId: "b-boc3", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
      ],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-thor-audun-saga",
      firstName: "Thor Audun",
      lastName: "Saga",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-arne-ola-lervag",
      firstName: "Arne Ola",
      lastName: "Lervåg",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-viktor-sigurd-wold-eide",
      firstName: "Viktor Sigurd",
      lastName: "Wold Eide",
      memberships: [{ nodeId: "b-boc2", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    // BOC 3's riders, from the club (Jakob, October 2026): «Ikke publiser» and photo consent unknown until an admin has decided.
    person({
      id: "bp-hans-ivar-syljuasen",
      firstName: "Hans Ivar",
      lastName: "Syljuåsen",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-trond-ericson",
      firstName: "Trond",
      lastName: "Ericson",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-oyvind-reitan",
      firstName: "Øyvind",
      lastName: "Reitan",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-bent-jerry-orneberg",
      firstName: "Bent Jerry",
      lastName: "Ørneberg",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-tom-rune-skogmo",
      firstName: "Tom Rune",
      lastName: "Skogmo",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-tony-daniel-bore",
      firstName: "Tony Daniel",
      lastName: "Bore",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-gro-anita-thomson",
      firstName: "Gro Anita",
      lastName: "Thomson",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-wenche-haukas",
      firstName: "Wenche",
      lastName: "Haukås",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-edvard-os",
      firstName: "Edvard",
      lastName: "Os",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-christer-rinnan-aafloen",
      firstName: "Christer Rinnan",
      lastName: "Aafloen",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-dory-raphael",
      firstName: "Dory",
      lastName: "Raphael",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-pal-robertstad",
      firstName: "Pål",
      lastName: "Robertstad",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-tom-kystad",
      firstName: "Tom",
      lastName: "Kystad",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-kjetil-ek-havnevik",
      firstName: "Kjetil Ek",
      lastName: "Havnevik",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-karin-orre",
      firstName: "Karin",
      lastName: "Orre",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-justin-wynford-andrew-fackrell",
      firstName: "Justin Wynford Andrew",
      lastName: "Fackrell",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-lars-skiebe-taroy",
      firstName: "Lars Skiebe",
      lastName: "Tarøy",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-age-rasmussen",
      firstName: "Åge",
      lastName: "Rasmussen",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-simen-fjeld",
      firstName: "Simen",
      lastName: "Fjeld",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-leif-sorsdal",
      firstName: "Leif",
      lastName: "Sørsdal",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-hanna-driesprong",
      firstName: "Hanna",
      lastName: "Driesprong",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-pal-hoff",
      firstName: "Pål",
      lastName: "Hoff",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-arne-tobias-malkenes-odegaard",
      firstName: "Arne Tobias Malkenes",
      lastName: "Ødegaard",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-jamila-nour",
      firstName: "Jamila",
      lastName: "Nour",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-elias-raphael",
      firstName: "Elias",
      lastName: "Raphael",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-wasim-zayed",
      firstName: "Wasim",
      lastName: "Zayed",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-ola-ellefsen",
      firstName: "Ola",
      lastName: "Ellefsen",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-erik-emil-almquist",
      firstName: "Erik Emil",
      lastName: "Almquist",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-oyvind-huseby",
      firstName: "Øyvind",
      lastName: "Huseby",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-richard-mcdowall",
      firstName: "Richard",
      lastName: "McDowall",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({
      id: "bp-christer-tryggestad",
      firstName: "Christer",
      lastName: "Tryggestad",
      memberships: [{ nodeId: "b-boc3", role: "athlete" }],
      privacy: { status: "restricted", photoConsent: "unknown" },
    }),
    person({ id: "bp-ida-foss", firstName: "Ida", lastName: "Foss", birthYear: 1995, memberships: [{ nodeId: "b-boc4", role: "athlete" }] }),
    person({ id: "bp-erik-vang", firstName: "Erik", lastName: "Vang", birthYear: 1972, memberships: [{ nodeId: "b-boc4", role: "athlete" }] }),
    person({ id: "bp-hilde-sand", firstName: "Hilde", lastName: "Sand", birthYear: 1981, memberships: [{ nodeId: "b-boc4", role: "athlete" }] }),
    person({ id: "bp-ole-haug", firstName: "Ole", lastName: "Haugland", birthYear: 1965, memberships: [{ nodeId: "b-boc4", role: "athlete" }] }),
    person({ id: "bp-nina-bakke", firstName: "Nina", lastName: "Bakken", birthYear: 1990, memberships: [{ nodeId: "b-boc4", role: "athlete" }] }),
    person({ id: "bp-arne-lund", firstName: "Arne", lastName: "Lundby", birthYear: 1958, memberships: [{ nodeId: "b-boc4", role: "athlete" }] }),
    person({
      id: "bp-tone",
      firstName: "Tone",
      lastName: "Krogh",
      memberships: [{ nodeId: "b-terreng-barn", role: "volunteer", title: "Foreldrekontakt" }],
      userId: "bu-tone",
    }),
    person({ id: "bp-rune", firstName: "Rune", lastName: "Fjeld", memberships: [], userId: "bu-rune" }),
    /* The riders behind the front page's example quotes (Club.testimonials):
       invented like the rest, with illustrated or stock portraits. */
    person({
      id: "bp-demo-sander",
      firstName: "Sander",
      lastName: "Wold",
      birthYear: 2014,
      memberships: [
        { nodeId: "b-bmx-voksen", role: "athlete" },
        { nodeId: "b-terreng-barn", role: "athlete" },
      ],
      stravaUrl: DEMO_STRAVA,
      portraitPhotoId: "b-ph-demo-sander",
    }),
    person({
      id: "bp-demo-magnus",
      firstName: "Magnus",
      lastName: "Berg",
      birthYear: 2010,
      memberships: [
        { nodeId: "b-downhill", role: "athlete" },
        { nodeId: "b-ungdom", role: "athlete" },
      ],
      stravaUrl: DEMO_STRAVA,
      portraitPhotoId: "b-ph-demo-magnus",
    }),
    person({
      id: "bp-demo-rebekka",
      firstName: "Rebekka",
      lastName: "Solvang",
      birthYear: 2009,
      memberships: [
        { nodeId: "b-junior", role: "athlete" },
        { nodeId: "b-boc2", role: "athlete" },
      ],
      stravaUrl: DEMO_STRAVA,
      portraitPhotoId: "b-ph-demo-rebekka",
    }),
    /* Invented riders and parents behind the group quotes (OrgNode.quotes). */
    person({ id: "bp-filip-aune", firstName: "Filip", lastName: "Aune", birthYear: 2012, memberships: [{ nodeId: "b-ungdom", role: "athlete" }] }),
    person({ id: "bp-ingvild-moe", firstName: "Ingvild", lastName: "Moe", memberships: [] }),
    person({ id: "bp-gunnar-lie", firstName: "Gunnar", lastName: "Lie", birthYear: 1964, memberships: [{ nodeId: "b-terreng-tur", role: "athlete" }] }),
    person({ id: "bp-heidi-ronning", firstName: "Heidi", lastName: "Rønning", birthYear: 1983, memberships: [{ nodeId: "b-terreng-tur", role: "athlete" }] }),
    person({ id: "bp-oyvind-tangen", firstName: "Øyvind", lastName: "Tangen", birthYear: 1986, memberships: [{ nodeId: "b-terreng-senior", role: "athlete" }] }),
    person({ id: "bp-kjetil-aas", firstName: "Kjetil", lastName: "Aas", birthYear: 1980, memberships: [{ nodeId: "b-downhill", role: "athlete" }] }),
    person({ id: "bp-marius-hovde", firstName: "Marius", lastName: "Hovde", memberships: [] }),
    person({ id: "bp-siri-lund", firstName: "Siri", lastName: "Lund", memberships: [] }),
    person({ id: "bp-anette-berg", firstName: "Anette", lastName: "Berg", memberships: [] }),
    person({ id: "bp-hakon-dale", firstName: "Håkon", lastName: "Dale", memberships: [] }),
    person({ id: "bp-thea-kvam", firstName: "Thea", lastName: "Kvam", birthYear: 2011, memberships: [{ nodeId: "b-bmx-voksen", role: "athlete" }] }),
    person({ id: "bp-anders-fjeld", firstName: "Anders", lastName: "Fjeld", birthYear: 1985, memberships: [{ nodeId: "b-banegruppa", role: "athlete" }] }),
    person({ id: "bp-line-kolstad", firstName: "Line", lastName: "Kolstad", birthYear: 1992, memberships: [{ nodeId: "b-banegruppa", role: "athlete" }] }),
    person({ id: "bp-bente-haug", firstName: "Bente", lastName: "Haug", birthYear: 1967, memberships: [{ nodeId: "b-spinning", role: "athlete" }] }),
    person({ id: "bp-rolf-strom", firstName: "Rolf", lastName: "Strøm", birthYear: 1958, memberships: [{ nodeId: "b-spinning", role: "athlete" }] }),
    person({ id: "bp-sigrid-lie", firstName: "Sigrid", lastName: "Lie", birthYear: 1994, memberships: [{ nodeId: "b-zwift", role: "athlete" }] }),
    person({
      id: "bp-demo-camilla",
      firstName: "Camilla",
      lastName: "Holm",
      birthYear: 1989,
      memberships: [
        { nodeId: "b-boc4", role: "athlete" },
        { nodeId: "b-terreng-tur", role: "athlete" },
      ],
      stravaUrl: DEMO_STRAVA,
      portraitPhotoId: "b-ph-demo-camilla",
    }),
    ...(
      [
        ["bp-jorgen-lillemoen", "Jørgen", "Lillemoen"],
        ["bp-valters-zabelis", "Valters", "Zabelis"],
        ["bp-ludvig-lier-tonne", "Ludvig", "Lier Tønne"],
        ["bp-nikolai-houge-haaland", "Nikolai", "Houge-Haaland"],
        ["bp-elias-haveland", "Elias", "Haveland"],
        ["bp-marcus-haugen", "Marcus", "Haugen"],
        ["bp-ulrik-krydsby", "Ulrik", "Krydsby"],
      ] as const
    ).map(([id, firstName, lastName]) => person({ id, firstName, lastName, memberships: [{ nodeId: "b-bmx", role: "athlete" }], privacy: { photoConsent: "unknown" } })),
  ].map((p) => ({ ...p, privacy: { ...p.privacy, consentUpdatedAt: p.privacy.photoConsent === "granted" ? d(-260) : undefined } }));
}

const users = (): User[] => [
  {
    id: "bu-christian",
    name: "Christian Adriaenssens",
    email: "post@baerumock.no",
    authProviders: ["google"],
    active: false,
    personId: "bp-christian",
    guardianOfPersonIds: [],
    roles: [{ role: "clubAdmin", nodeId: "b-boc" }],
  },
  {
    id: "bu-anders-anker-rasch",
    name: "Anders Anker-Rasch",
    email: "terreng@baerumock.no",
    authProviders: ["email"],
    active: false,
    personId: "bp-anders-anker-rasch",
    guardianOfPersonIds: [],
    roles: [{ role: "sectionAdmin", nodeId: "b-terreng" }],
  },
  {
    id: "bu-thelia",
    name: "Thélia Haugen",
    email: "bmx@baerumock.no",
    authProviders: ["email"],
    active: false,
    personId: "bp-thelia",
    guardianOfPersonIds: [],
    roles: [{ role: "sectionAdmin", nodeId: "b-bmx" }],
  },
  {
    id: "bu-jakob",
    name: "Jakob Jølstad",
    email: "jakob.jolstad@gmail.com",
    authProviders: ["email"],
    personId: "bp-jakob",
    guardianOfPersonIds: [],
    roles: [{ role: "clubAdmin", nodeId: "b-boc" }],
  },
  {
    id: "bu-gunhild",
    name: "Gunhild Berg",
    email: "ungdom@baerumock.no",
    phone: "900 80 676",
    authProviders: ["email"],
    active: false,
    personId: "bp-gunhild",
    guardianOfPersonIds: [],
    roles: [
      { role: "groupAdmin", nodeId: "b-ungdom" },
      { role: "groupAdmin", nodeId: "b-junior" },
    ],
  },
  {
    id: "bu-tone",
    name: "Tone Krogh",
    email: "tone.krogh@eksempel.no",
    phone: "938 76 410",
    authProviders: ["email"],
    active: false,
    personId: "bp-tone",
    guardianOfPersonIds: ["bp-oliver", "bp-selma"],
    roles: [
      { role: "contributor", nodeId: "b-terreng-barn" },
      { role: "guardian", nodeId: "b-terreng-barn" },
    ],
  },
  {
    id: "bu-rune",
    name: "Rune Fjeld",
    email: "rune.fjeld@eksempel.no",
    phone: "922 30 654",
    authProviders: ["email"],
    active: false,
    personId: "bp-rune",
    guardianOfPersonIds: ["bp-mathea", "bp-noah"],
    roles: [{ role: "guardian", nodeId: "b-bmx-racing" }],
  },
];

/* ── Photographs ──────────────────────────────────────────────────────────
   Development photography from Unsplash, chosen to match what each group
   actually does — BMX on a track, terreng on a trail, bane on a velodrom —
   and shown with the film grade the club uses on its own shots (see
   .photo-film in globals.css). A real club replaces these with its own
   pictures; the riders are then covered by the consent and anonymisation
   flow like any other photo. */

interface PhotoDef {
  id: string;
  ref: string;
  width: number;
  height: number;
  tone: string;
  photographer: string;
  alt: string;
  nodeId: string;
  caption: string;
  focal?: { x: number; y: number };
  tall?: Photo["tall"];
}

const shot = (p: PhotoDef): Photo => ({
  id: p.id,
  src: `https://images.unsplash.com/${p.ref}`,
  width: p.width,
  height: p.height,
  focal: p.focal ?? { x: 50, y: 50 },
  ...(p.tall && { tall: p.tall }),
  tone: p.tone,
  alt: p.alt,
  caption: [text(p.caption)],
  nodeId: p.nodeId,
  grade: "film",
  people: [],
  redactions: [],
  source: { provider: "unsplash", photographer: p.photographer },
});

const photos = (): Photo[] => [
  /* Behind «Bli med» on every group page: the club riding away down a
     forest road, in club kit. */
  {
    id: "b-ph-join",
    src: joinPhoto.src,
    width: joinPhoto.width,
    height: joinPhoto.height,
    focal: { x: 48, y: 58 },
    // On the wide band, closer and from the left edge: the riders land about
    // two thirds across, clear of the text on the left.
    mdFocal: { x: 0, y: 58 },
    mdZoom: 1.35,
    tone: "#5f6b4a",
    alt: "BOC-ryttere i gul klubbdrakt sykler samlet bortover en skogsvei, sett bakfra",
    caption: [text("Fellestrening")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* Portraits for the example member quotes on the front page: illustrated
     riders in club kit supplied by the site owner, and one stock photograph
     (Unsplash). Not club members; see Club.testimonials. */
  /* The maps of two recommended tours, as Strava draws them (screenshots of the routes; no people). */
  {
    id: "b-ph-route-baerumsrunden",
    src: baerumsrundenMap.src,
    width: baerumsrundenMap.width,
    height: baerumsrundenMap.height,
    focal: { x: 50, y: 50 },
    tone: "#9bb08a",
    alt: "Kart over Bærumsrunden fra Sandvika, slik ruten er tegnet i Strava",
    nodeId: "b-landevei",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-route-sant-salvador",
    src: santSalvadorMap.src,
    width: santSalvadorMap.width,
    height: santSalvadorMap.height,
    focal: { x: 50, y: 50 },
    tone: "#9bb08a",
    alt: "Kart over Sant Salvador på Mallorca, slik ruten er tegnet i Strava",
    nodeId: "b-landevei",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* From the club's Mallorca trips (uploaded by Jakob, October 2026). Riders are mostly seen from behind or small in the frame. */
  {
    id: "b-ph-mallorca-road",
    src: mallorcaRoadPhoto.src,
    width: mallorcaRoadPhoto.width,
    height: mallorcaRoadPhoto.height,
    focal: { x: 50, y: 50 },
    tone: "#6e8aa3",
    alt: "Syklister i gule BOC-drakter på en åpen vei ved steinmurer og lyng på Mallorca",
    nodeId: "b-landevei",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-mallorca-forest",
    src: mallorcaForestPhoto.src,
    width: mallorcaForestPhoto.width,
    height: mallorcaForestPhoto.height,
    focal: { x: 50, y: 50 },
    tone: "#4f5a3a",
    alt: "Gruppe syklister sett bakfra på en grusvei gjennom skogen",
    nodeId: "b-landevei",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-mallorca-street",
    src: mallorcaStreetPhoto.src,
    width: mallorcaStreetPhoto.width,
    height: mallorcaStreetPhoto.height,
    focal: { x: 50, y: 55 },
    tone: "#c9a77f",
    alt: "Syklister i gule BOC-drakter i en smal gate mellom gamle hus på Mallorca",
    nodeId: "b-landevei",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-mallorca-side",
    src: mallorcaSidePhoto.src,
    width: mallorcaSidePhoto.width,
    height: mallorcaSidePhoto.height,
    focal: { x: 50, y: 50 },
    tone: "#8aa6c4",
    alt: "Syklister i gule drakter i fart under blå himmel på Mallorca",
    nodeId: "b-landevei",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-mallorca-lane",
    src: mallorcaLanePhoto.src,
    width: mallorcaLanePhoto.width,
    height: mallorcaLanePhoto.height,
    focal: { x: 50, y: 50 },
    tone: "#7c8f6a",
    alt: "Syklister sett bakfra på en solfylt smal vei mellom steinmurer og trær",
    nodeId: "b-landevei",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-mallorca-track",
    src: mallorcaTrackPhoto.src,
    width: mallorcaTrackPhoto.width,
    height: mallorcaTrackPhoto.height,
    focal: { x: 50, y: 50 },
    tone: "#a9946a",
    alt: "Syklister sett bakfra på en grusvei mellom grønne hekker",
    nodeId: "b-landevei",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-demo-sander",
    src: demoSanderPhoto.src,
    width: demoSanderPhoto.width,
    height: demoSanderPhoto.height,
    focal: { x: 50, y: 42 },
    tone: "#6f7f63",
    alt: "Smilende gutt med sykkelhjelm og sort BOC-drakt",
    caption: [text("Eksempelbilde")],
    nodeId: "b-bmx-voksen",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  shot({
    id: "b-ph-demo-magnus",
    ref: "photo-1624831662357-97d6af9055b2",
    width: 4351,
    height: 6424,
    tone: "#4f5a44",
    photographer: "Nathanaël Desmeules",
    focal: { x: 50, y: 30 },
    alt: "Tenåring med fullface-hjelm skjøvet opp i pannen smiler i skogen",
    nodeId: "b-downhill",
    caption: "Eksempelbilde",
  }),
  {
    id: "b-ph-demo-rebekka",
    src: demoRebekkaPhoto.src,
    width: demoRebekkaPhoto.width,
    height: demoRebekkaPhoto.height,
    focal: { x: 78, y: 38 },
    cardStyle: "natural",
    tone: "#5d6b6e",
    alt: "Ung kvinne med hjelm, solbriller og sort BOC-drakt",
    caption: [text("Eksempelbilde")],
    nodeId: "b-junior",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-demo-camilla",
    src: demoCamillaPhoto.src,
    width: demoCamillaPhoto.width,
    height: demoCamillaPhoto.height,
    focal: { x: 52, y: 38 },
    tone: "#7f8f5a",
    alt: "Smilende kvinne med hjelm og gul BOC-drakt ved et vann",
    caption: [text("Eksempelbilde")],
    nodeId: "b-boc4",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* The club's own photograph of Ulrik Gerner on the podium in the
     NorgesCup, for its report on the result. A tall frame, so the focal
     point holds the BOC rider on the top step in a wide crop. */
  {
    id: "b-ph-ulrik-gerner",
    src: ulrikGernerPhoto.src,
    width: ulrikGernerPhoto.width,
    height: ulrikGernerPhoto.height,
    focal: { x: 32, y: 36 },
    tone: "#6e8fb0",
    alt: "BOC-rytter i sort og gul drakt øverst på pallen i NorgesCupen i utfor, med to andre ryttere på pallen ved siden av",
    caption: [text("Pallen i NorgesCupen i utfor")],
    nodeId: "b-downhill",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* The club's own photograph from NorgesCup 2026, from its news report.
     Nobody in it is tagged: which rider is which is not recorded. */
  {
    id: "b-ph-bmx-norgescup",
    src: bmxNorgescupPhoto.src,
    width: bmxNorgescupPhoto.width,
    height: bmxNorgescupPhoto.height,
    focal: { x: 50, y: 52 },
    tone: "#6f7a5c",
    alt: "Seks BMX-ryttere i gule BOC-drakter står ved syklene sine med pokaler og diplomer foran BOC BMX-teltet",
    caption: [text("BOC BMX etter sesongavslutningen i NorgesCupen på Sviland")],
    nodeId: "b-bmx",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* The club's own photograph from Styrkeprøven, served from the
     project. It already carries its grade, so it gets no film treatment. */
  /* The club's own photograph from Styrkeprøven: the front page's hero. Its
     narrow cut is also the road groups' cover (b-ph-landevei-hero below) —
     the wide one puts the riders too far to the side in a cover's crop. */
  {
    id: "b-ph-hero",
    src: styrkeprovenHero.src,
    width: styrkeprovenHero.width,
    height: styrkeprovenHero.height,
    focal: { x: 40, y: 58 },
    tone: "#728171",
    alt: "BOC-ryttere i gul klubbdrakt sykler samlet på en fjellvei under Styrkeprøven",
    caption: [text("BOC under Styrkeprøven")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },

  /* BOC 1's cover: the front page's own wide photograph (b-ph-hero), which is sharper than the narrow cut BOC 1 used to have,
     framed on the riders, who stand in the right third of it. A tall card shows only a slice of the width, so `tall` zooms in
     (1.4) and moves the window to the front riders, with their heads in the upper part of the card, clear of the text; a wide
     frame shows the whole width and just needs the riders' height. */
  {
    id: "b-ph-boc1-cover",
    src: styrkeprovenHero.src,
    width: styrkeprovenHero.width,
    height: styrkeprovenHero.height,
    // Phone: the frame shows the whole picture, so zoom in on the riders in the right third until they fill it.
    focal: { x: 90, y: 75 },
    zoom: 1.9,
    // From md up the frame is wide (the desktop hero is in two columns, text to the left): zoom in and hold the right third, where the riders are.
    mdZoom: 1.5,
    mdFocal: { x: 88, y: 62 },
    lgFocal: { x: 95, y: 62 },
    tall: { focal: { x: 81, y: 100 }, zoom: 1.4 },
    tone: "#728171",
    alt: "BOC-ryttere i gul klubbdrakt sykler samlet på en fjellvei under Styrkeprøven",
    caption: [text("BOC under Styrkeprøven")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },

  /* Styrkeprøven 2023 (uploaded by Jakob, October 2026): the hero of the ride pages (Sykkelritt, each race, Andre ritt). */
  {
    id: "b-ph-styrkeproven-2023",
    src: styrkeprovenRittPhoto.src,
    width: styrkeprovenRittPhoto.width,
    height: styrkeprovenRittPhoto.height,
    focal: { x: 62, y: 50 },
    tone: "#6f7f63",
    alt: "BOC-ryttere i gul klubbdrakt sykler i en samlet gruppe sammen med ryttere i rosa drakter på en skogsvei under Styrkeprøven 2023",
    caption: [text("BOC under Styrkeprøven 2023")],
    nodeId: "b-landevei",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* Genus Open's main picture (uploaded by Jakob, October 2026): the podium under the Genus arch. */
  {
    id: "b-ph-genus-open",
    src: genusOpenPhoto.src,
    width: genusOpenPhoto.width,
    height: genusOpenPhoto.height,
    focal: { x: 50, y: 40 },
    tone: "#6b6f68",
    alt: "Tre syklister jubler med knyttet neve på podiet under Genus-buen i Genus Open",
    caption: [text("Genus Open")],
    nodeId: "b-landevei",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* Bærum Sykkelpark, the pictures on the club's page about the plans (baerumock.no/bærum_sykkelpark, read in October 2026). None shows an identifiable person. */
  {
    id: "b-ph-sykkelpark-1",
    src: "/sykkelpark/1.webp",
    width: 1360,
    height: 712,
    focal: { x: 50, y: 50 },
    tone: "#6f7a5c",
    alt: "Dronefoto av området i juni 2025: BMX-banen i midten, pumptrack mellom klubbhuset og BMX-banen, og kommunens modulære pumptrack til høyre",
    caption: [text("Dagens område i juni 2025. Foto: Oppvekst Prosjekt")],
    credit: "Oppvekst Prosjekt",
    nodeId: "b-boc",
    people: [],
    noPeople: true,
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-sykkelpark-2",
    src: "/sykkelpark/2.webp",
    width: 1600,
    height: 619,
    focal: { x: 50, y: 50 },
    tone: "#f4f4f6",
    alt: "Oversikt over delprosjektene i Bærum Sykkelpark: forstudie og forprosjekt for sykkelparken (pumptrack, terrengsykkelløyper, hopplinjer og trafikkpark), tribune og sosialområde, asfaltert tilkomst, BMX-hall og klubbhus",
    nodeId: "b-boc",
    people: [],
    noPeople: true,
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-sykkelpark-3",
    src: "/sykkelpark/3.webp",
    width: 1280,
    height: 720,
    focal: { x: 50, y: 50 },
    tone: "#eef2ee",
    alt: "Tegnet tidslinje for realisering: 2026 første delprosjekter, 2027 pumptrack og terrengløyper, 2028 hopplinjer og trafikkpark, 2030 hele sykkelparken ferdig",
    nodeId: "b-boc",
    people: [],
    noPeople: true,
    redactions: [],
    source: { provider: "upload" },
  },
  /* Bærum Sykkelpark, drawings from the masterplan (May 2026). Christian: the club may use Velosolutions' illustrations as long as
     they are credited (21 December 2026). The two clubhouse drafts are Oppvekst Prosjekt's, as the masterplan credits them. No people. */
  {
    id: "b-ph-sykkelpark-pumptrack",
    src: "/sykkelpark/pumptrack.webp",
    width: 1600,
    height: 931,
    focal: { x: 50, y: 50 },
    tone: "#65633d",
    alt: "Tegning av den nye pumptracken: en svart asfaltbane med kuler og doserte svinger i røde kanter, med gress og små stier mellom sløyfene",
    caption: [text("Slik kan den nye pumptracken bli. Illustrasjon: Velosolutions")],
    credit: "Velosolutions",
    nodeId: "b-boc",
    people: [],
    noPeople: true,
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-sykkelpark-vorld",
    src: "/sykkelpark/vorld-app.webp",
    width: 1474,
    height: 664,
    focal: { x: 50, y: 50 },
    tone: "#959092",
    alt: "Fem mobilskjermer med VORLD-appen: rundetid, resultatliste og kart",
    caption: [text("VORLD-appen gir tidtaking på pumptracken. Illustrasjon: Velosolutions")],
    credit: "Velosolutions",
    nodeId: "b-boc",
    people: [],
    noPeople: true,
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-sykkelpark-barnas-freestyle",
    src: "/sykkelpark/barnas-freestylepark.webp",
    width: 1600,
    height: 761,
    focal: { x: 50, y: 50 },
    tone: "#867e5a",
    alt: "Tegning av barnas freestylepark: små hopp i grus og tre ved siden av en parkeringsplass",
    caption: [text("Barnas freestylepark. Illustrasjon: Velosolutions")],
    credit: "Velosolutions",
    nodeId: "b-boc",
    people: [],
    noPeople: true,
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-sykkelpark-freestyle",
    src: "/sykkelpark/freestylepark.webp",
    width: 973,
    height: 548,
    focal: { x: 50, y: 50 },
    tone: "#857a5c",
    alt: "Tegning av freestyleparken: en høy startrampe i tre, hopp i tre og en luftpute å lande på",
    caption: [text("Freestyleparken, med luftpute for trening på nye triks. Illustrasjon: Velosolutions")],
    credit: "Velosolutions",
    nodeId: "b-boc",
    people: [],
    noPeople: true,
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-sykkelpark-ferdighetspark",
    src: "/sykkelpark/ferdighetspark.webp",
    width: 1600,
    height: 1024,
    focal: { x: 50, y: 50 },
    tone: "#616054",
    alt: "Tegning av ferdighetsparken og barnas trafikkby: asfalterte veier med fotgjengerfelt, elementer i tre og pumptrack i bakgrunnen",
    caption: [text("Ferdighetsparken og barnas trafikkby. Illustrasjon: Velosolutions")],
    credit: "Velosolutions",
    nodeId: "b-boc",
    people: [],
    noPeople: true,
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-sykkelpark-tribune",
    src: "/sykkelpark/tribune.webp",
    width: 1600,
    height: 801,
    focal: { x: 50, y: 50 },
    tone: "#656c5c",
    alt: "Tegning av en tribune i tre med blå seter og piknikbord foran",
    caption: [text("Prinsippskisse av tribunen med sosialt område. Illustrasjon: Velosolutions")],
    credit: "Velosolutions",
    nodeId: "b-boc",
    people: [],
    noPeople: true,
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-sykkelpark-klubbhus-ombygging",
    src: "/sykkelpark/klubbhus-ombygging.webp",
    width: 983,
    height: 573,
    focal: { x: 50, y: 50 },
    tone: "#6a6e60",
    alt: "Tegning av dagens hvite klubbhus, pusset opp og bygget på, med pumptrack foran",
    caption: [text("Utkast 1: dagens klubbhus beholdes og bygges på. Visualisering: Oppvekst Prosjekt")],
    credit: "Oppvekst Prosjekt",
    nodeId: "b-boc",
    people: [],
    noPeople: true,
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-sykkelpark-klubbhus-nybygg",
    src: "/sykkelpark/klubbhus-nybygg.webp",
    width: 1537,
    height: 766,
    focal: { x: 50, y: 50 },
    tone: "#747565",
    alt: "Tegning av et nytt, svart klubbhus i én etasje med store vinduer, med pumptrack foran",
    caption: [text("Utkast 2: nytt klubbhus på samme tomt. Visualisering: Oppvekst Prosjekt")],
    credit: "Oppvekst Prosjekt",
    nodeId: "b-boc",
    people: [],
    noPeople: true,
    redactions: [],
    source: { provider: "upload" },
  },
  /* Genus Open, the pictures from the race (uploaded by Jakob, October 2026). Everyone in them has agreed through the sign-up for the race. Those the file name or the club named are tagged; Jakob Jølstad took them. */
  {
    id: "b-ph-genus-open-hans-raavand",
    src: genusPhotoHansRaavand.src,
    width: genusPhotoHansRaavand.width,
    height: genusPhotoHansRaavand.height,
    focal: { x: 50, y: 35 },
    tone: "#6e5346",
    alt: "Mann utkledd som djevel med røde horn, rød kappe og svart skjegg ler mot kameraet",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [{ personId: "bp-hans-raavand", region: null }],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-05102",
    src: genusPhoto05102.src,
    width: genusPhoto05102.width,
    height: genusPhoto05102.height,
    focal: { x: 50, y: 40 },
    tone: "#787164",
    alt: "Syklist med armene i været står øverst på seierspallen under Genus-buen",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-04742",
    src: genusPhoto04742.src,
    width: genusPhoto04742.width,
    height: genusPhoto04742.height,
    focal: { x: 50, y: 35 },
    tone: "#6f665a",
    alt: "Syklist i oransje og svart drakt jubler med knyttet neve på en grusvei i skogen",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-04879",
    src: genusPhoto04879.src,
    width: genusPhoto04879.width,
    height: genusPhoto04879.height,
    focal: { x: 50, y: 40 },
    tone: "#6c6a5f",
    alt: "Syklist i svart drakt kommer mot kameraet på en grusvei, med en rytter bak",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-05116",
    src: genusPhoto05116.src,
    width: genusPhoto05116.width,
    height: genusPhoto05116.height,
    focal: { x: 50, y: 40 },
    tone: "#837d6b",
    alt: "Syklist i gul BOC-drakt og gul hjelm står på seierspallen under Genus-buen",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-04948",
    src: genusPhoto04948.src,
    width: genusPhoto04948.width,
    height: genusPhoto04948.height,
    focal: { x: 50, y: 40 },
    tone: "#595445",
    alt: "Tre syklister i gule drakter sykler sammen mot kameraet på grusveien",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-05058",
    src: genusPhoto05058.src,
    width: genusPhoto05058.width,
    height: genusPhoto05058.height,
    focal: { x: 50, y: 40 },
    tone: "#5a5246",
    alt: "Genus-buen i startområdet, med en person i rød kappe som løper gjennom",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-mikkel-olsson",
    src: genusPhotoMikkelOlsson.src,
    width: genusPhotoMikkelOlsson.width,
    height: genusPhotoMikkelOlsson.height,
    focal: { x: 50, y: 45 },
    tone: "#3f3a32",
    alt: "Syklist i svart BOC-drakt og hvit hjelm sykler på en grusvei, med en annen rytter i forgrunnen",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [{ personId: "bp-mikkel-olsson", region: null }],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-05069",
    src: genusPhoto05069.src,
    width: genusPhoto05069.width,
    height: genusPhoto05069.height,
    focal: { x: 50, y: 45 },
    tone: "#4c4740",
    alt: "Fire personer i samtale i startområdet, to av dem med sykkelhjelm",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-04913",
    src: genusPhoto04913.src,
    width: genusPhoto04913.width,
    height: genusPhoto04913.height,
    focal: { x: 50, y: 40 },
    tone: "#504838",
    alt: "Syklist i rød drakt kommer mot kameraet, med en rytter i oransje drakt bak",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-05128",
    src: genusPhoto05128.src,
    width: genusPhoto05128.width,
    height: genusPhoto05128.height,
    focal: { x: 50, y: 40 },
    tone: "#5d5a49",
    alt: "Mann i gul BOC-jakke og et barn står under Genus-buen",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-jon-amundsen",
    src: genusPhotoJonAmundsen.src,
    width: genusPhotoJonAmundsen.width,
    height: genusPhotoJonAmundsen.height,
    focal: { x: 50, y: 35 },
    tone: "#59584c",
    alt: "Mann med briller i refleksvest foran en mann med mikrofon og nettbrett",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [{ personId: "bp-jon-asbjorn-amundsen", region: null }],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-genus-open-05070",
    src: genusPhoto05070.src,
    width: genusPhoto05070.width,
    height: genusPhoto05070.height,
    focal: { x: 50, y: 45 },
    tone: "#775047",
    alt: "Folk samlet under et telt i startområdet, med en syklist i rødt uskarp i forgrunnen",
    nodeId: "b-landevei",
    credit: "Jakob Jølstad",
    photographer: { kind: "member", refId: "bp-jakob", name: "Jakob Jølstad" },
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* Tyrifjorden Rundt (uploaded by Jakob, October 2026): the club's riders in a group, seen from behind. */
  {
    id: "b-ph-tyrifjorden-rundt",
    src: tyrifjordenRundtPhoto.src,
    width: tyrifjordenRundtPhoto.width,
    height: tyrifjordenRundtPhoto.height,
    focal: { x: 50, y: 45 },
    tone: "#6d7d5e",
    alt: "BOC-ryttere i gule drakter med startnummer, sett bakfra, i en samlet gruppe på vei opp en bakke",
    caption: [text("BOC-ryttere i Tyrifjorden Rundt")],
    nodeId: "b-landevei",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-hero-narrow",
    src: styrkeprovenNarrow.src,
    width: styrkeprovenNarrow.width,
    height: styrkeprovenNarrow.height,
    focal: { x: 50, y: 58 },
    tone: "#728171",
    alt: "BOC-ryttere i gul klubbdrakt sykler samlet på en fjellvei under Styrkeprøven",
    caption: [text("BOC under Styrkeprøven")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* A taller portrait cut of the same Styrkeprøven photograph, shot for the
     front page's mobile hero: the group sits in the upper third with a long
     stretch of empty road below them, room enough for the statement to sit
     on the photograph itself instead of on a band beneath it. */
  {
    id: "b-ph-hero-mobile",
    src: heroMobilePhoto.src,
    width: heroMobilePhoto.width,
    height: heroMobilePhoto.height,
    focal: { x: 50, y: 20 },
    tone: "#728171",
    alt: "BOC-ryttere i gul klubbdrakt sykler i kolonne på en fjellvei, med mye vei i forgrunnen",
    caption: [text("BOC under Styrkeprøven")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* The hero's two cuts at dusk, with the riders' lights on, for the
     visitor's dark mode (see the front page's hero). Same framing as the
     daylight cuts, so the statement sits in the same place on both. */
  {
    id: "b-ph-hero-dark",
    src: heroWideDarkPhoto.src,
    width: heroWideDarkPhoto.width,
    height: heroWideDarkPhoto.height,
    focal: { x: 40, y: 58 },
    tone: "#1c2533",
    alt: "BOC-ryttere i gul klubbdrakt sykler samlet på en fjellvei i skumringen, med lys på syklene",
    caption: [text("BOC under Styrkeprøven")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-hero-mobile-dark",
    src: heroMobileDarkPhoto.src,
    width: heroMobileDarkPhoto.width,
    height: heroMobileDarkPhoto.height,
    focal: { x: 50, y: 20 },
    tone: "#1c2533",
    alt: "BOC-ryttere i gul klubbdrakt sykler i kolonne på en fjellvei i skumringen, med lys på syklene",
    caption: [text("BOC under Styrkeprøven")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* The same narrow cut as the cover of Landevei: closer,
     and with the frame lowered so the riders sit above the «Neste aktivitet»
     card that covers the lower left of a branch hero. */
  {
    id: "b-ph-landevei-hero",
    src: styrkeprovenNarrow.src,
    width: styrkeprovenNarrow.width,
    height: styrkeprovenNarrow.height,
    focal: { x: 35, y: 100 },
    zoom: 1.3,
    tone: "#728171",
    alt: "BOC-ryttere i gul klubbdrakt sykler samlet på en fjellvei under Styrkeprøven",
    caption: [text("BOC under Styrkeprøven")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* BOC 1 takes the same cut a little further right: its cover is mostly
     seen as a tall card (the carousel), where the Landevei crop cuts the
     riders off at the right edge. */
  {
    id: "b-ph-boc-fast-hero",
    src: styrkeprovenNarrow.src,
    width: styrkeprovenNarrow.width,
    height: styrkeprovenNarrow.height,
    focal: { x: 55, y: 100 },
    zoom: 1.3,
    tall: { focal: { x: 50, y: 100 }, zoom: 1.45 },
    tone: "#728171",
    alt: "BOC-ryttere i gul klubbdrakt sykler samlet på en fjellvei under Styrkeprøven",
    caption: [text("BOC under Styrkeprøven")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },

  /* Group photos for BOC 2–4, the riders standing in a row: the focal
     point is the middle of the row, so a tall card keeps the faces. On the
     tall cards (Photo.tall) they are lifted clear of the card text. */
  {
    id: "b-ph-boc2",
    src: boc2Photo.src,
    width: boc2Photo.width,
    height: boc2Photo.height,
    focal: { x: 50, y: 45 },
    tall: { focal: { x: 50, y: 100 }, zoom: 1.15 },
    tone: "#7f8c5c",
    alt: "Rundt tjue ryttere i gul BOC-drakt stiller opp på plenen foran et murbygg",
    caption: [text("BOC 2 samlet")],
    nodeId: "b-boc2",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-boc3",
    src: boc3Photo.src,
    width: boc3Photo.width,
    height: boc3Photo.height,
    focal: { x: 50, y: 58 },
    tall: { focal: { x: 50, y: 100 }, zoom: 1.3 },
    tone: "#8b9096",
    alt: "Ryttere i gul BOC-drakt smiler til kamera med brusflasker i hendene, på en parkeringsplass under blå himmel",
    caption: [text("BOC 3 samlet")],
    nodeId: "b-boc3",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-boc4",
    src: boc4Photo.src,
    width: boc4Photo.width,
    height: boc4Photo.height,
    focal: { x: 50, y: 55 },
    tall: { focal: { x: 50, y: 100 }, zoom: 1.2 },
    tone: "#6f7c5f",
    alt: "Ryttere i gul BOC-drakt og andre klubbdrakter på gresset ved en bensinstasjon, med åser og blå himmel bak",
    caption: [text("BOC 4 samlet")],
    nodeId: "b-boc4",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },

  /* The meeting point for BOC 1–4 on weekdays, shown on its venue card in
     «Når og hvor». The riders are club members at a normal start. */
  {
    id: "b-ph-bekkestua",
    src: bekkestuaPhoto.src,
    width: bekkestuaPhoto.width,
    height: bekkestuaPhoto.height,
    focal: { x: 62, y: 52 },
    tone: "#9aa0a4",
    alt: "Ryttere i gul BOC-drakt står med syklene på Bekkestua torg før trening, med en kafébygning bak",
    caption: [text("Oppmøte på Bekkestua torg")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },

  /* The Sunday meeting point for BOC 1–4, shown on its venue card in «Når og
     hvor». Converted from the PNG supplied (3 MB) to a JPEG for the page. */
  {
    id: "b-ph-kaffebrenneriet",
    src: kaffebrenneriet.src,
    width: kaffebrenneriet.width,
    height: kaffebrenneriet.height,
    focal: { x: 50, y: 62 },
    tone: "#a8a28a",
    alt: "Rundt tretti ryttere i gul BOC-drakt samles med syklene foran Kaffebrenneriet i Sandvika en solrik søndag",
    caption: [text("Oppmøte ved Kaffebrenneriet")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },

  /* The club's own pictures for BMX Gruppe 1 and 2 and for Junior. They show
     children and young riders, so they are not tagged to anyone in the
     register here; tag them in admin if one of them should be hidden should
     they ever be anonymised. */
  {
    id: "b-ph-bmx-gruppe1",
    src: bmxGruppe1Photo.src,
    width: bmxGruppe1Photo.width,
    height: bmxGruppe1Photo.height,
    focal: { x: 45, y: 52 },
    tone: "#6f7f4a",
    alt: "Tre barn på BMX-sykler hopper over bølgene på banen ved Bærum Sykkelpark i kveldssol",
    caption: [text("BMX Gruppe 1 på banen")],
    nodeId: "b-bmx-rekrutt",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-bmx-start",
    src: bmxStartPhoto.src,
    width: bmxStartPhoto.width,
    height: bmxStartPhoto.height,
    focal: { x: 50, y: 55 },
    tone: "#7a8a70",
    alt: "Mange barn i gul BOC-drakt og hjelm står klare på startstreken til et BMX-ritt, med foresatte og telt bak",
    caption: [text("Klare for start")],
    nodeId: "b-bmx-racing",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-junior",
    src: juniorPhoto.src,
    width: juniorPhoto.width,
    height: juniorPhoto.height,
    focal: { x: 50, y: 40 },
    tone: "#5f6a3a",
    alt: "Tre unge ryttere i gul BOC-drakt smiler og drikker saft under BOC-teltet etter et ritt",
    caption: [text("Juniorene etter ritt")],
    nodeId: "b-junior",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* The spinning room in Gjønneshallen, replacing the stock photo that stood
     here: same id, so every page that showed it now shows the club's own. */
  {
    id: "b-ph-spinning",
    src: spinningPhoto.src,
    width: spinningPhoto.width,
    height: spinningPhoto.height,
    focal: { x: 48, y: 48 },
    tone: "#c9c6bd",
    alt: "Rundt ti ryttere, de fleste i gul BOC-drakt, sykler på spinningsykler i salen i Gjønneshallen",
    caption: [text("Spinning")],
    nodeId: "b-innendors",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },

  {
    id: "b-ph-terreng",
    src: terrengPhoto.src,
    width: terrengPhoto.width,
    height: terrengPhoto.height,
    focal: { x: 55, y: 40 },
    tone: "#6c6353",
    alt: "Terrengsyklist i gul BOC-drakt i utforløype i skogen, med publikum bak spenningsbåndet",
    caption: [text("Utfor i terreng")],
    nodeId: "b-terreng",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },

  /* Landevei */
  shot({
    id: "b-ph-landevei-group",
    ref: "photo-1600403477955-2b8c2cfab221",
    width: 3936,
    height: 2624,
    tone: "#9aa39a",
    photographer: "Martin Magnemyr",
    focal: { x: 50, y: 62 },
    alt: "Gruppe syklister på smal vei gjennom skogen",
    nodeId: "b-landevei",
    caption: "Fellestrening i fartsgrupper",
  }),
  shot({
    id: "b-ph-landevei-corner",
    ref: "photo-1605050825077-289f85b6cf43",
    width: 3949,
    height: 2633,
    tone: "#b8bcc8",
    photographer: "Munbaik Cycling Clothing",
    focal: { x: 50, y: 58 },
    tall: { focal: { x: 42, y: 100 }, zoom: 1.13 },
    alt: "Tre syklister i sving på landevei",
    nodeId: "b-landevei",
    caption: "Rittfart på klubbtur",
  }),
  shot({
    id: "b-ph-landevei-coast",
    ref: "photo-1541625602330-2277a4c46182",
    width: 6000,
    height: 4000,
    tone: "#d9d9d9",
    photographer: "Coen van de Broek",
    focal: { x: 45, y: 55 },
    alt: "To syklister på vei langs sjøen",
    nodeId: "b-boc3",
    caption: "Søndagstur med kaffestopp",
  }),
  shot({
    id: "b-ph-landevei-pair",
    ref: "photo-1681295692638-97ace05f56b4",
    width: 5367,
    height: 3578,
    tone: "#cfd3cf",
    photographer: "Tuvalum",
    tall: { focal: { x: 37, y: 100 }, zoom: 1.18 },
    alt: "To syklister på vei med åser i bakgrunnen",
    nodeId: "b-ungdom",
    caption: "Langtur på fredag",
  }),

  /* Terreng */
  shot({
    id: "b-ph-terreng-berm",
    ref: "photo-1562861894-0918c74b6448",
    width: 5000,
    height: 2825,
    tone: "#555356",
    photographer: "Axel Brunst",
    focal: { x: 45, y: 55 },
    alt: "Terrengsyklist i doserte sving på skogssti",
    nodeId: "b-terreng",
    caption: "Stier i Vestmarka",
  }),
  shot({
    id: "b-ph-downhill",
    ref: "photo-1594942939850-d8da299577f3",
    width: 4000,
    height: 5000,
    tone: "#bab0a4",
    photographer: "Tim Foster",
    focal: { x: 50, y: 45 },
    alt: "Terrengsyklist på bratt, rotete sti",
    nodeId: "b-downhill",
    caption: "Utforsesongen i Drammen",
  }),
  shot({
    id: "b-ph-terreng-ungdom",
    ref: "photo-1566728060299-ad216d6fa3c1",
    width: 3840,
    height: 5760,
    tone: "#2d2d2d",
    photographer: "Markus Spiske",
    focal: { x: 50, y: 42 },
    alt: "Ung terrengsyklist med startnummer i skogen",
    nodeId: "b-terreng-barn",
    caption: "Karusellritt for ungdom",
  }),
  shot({
    id: "b-ph-terrengskolen",
    ref: "photo-1595010310173-5c30b556d052",
    width: 4000,
    height: 5000,
    tone: "#373117",
    photographer: "Kelly Sikkema",
    focal: { x: 50, y: 45 },
    alt: "Barn på terrengsykkel på grussti",
    nodeId: "b-terrengskolen",
    caption: "Terreng Rekrutt på Eineåsen",
  }),

  /* The club's BMX photograph is shared by the discipline, groups and BMX
     stories so every BMX surface uses the supplied club imagery. */
  /* The club kits from Kalas, race and leisure. The source is a small
     screenshot with image-search marks along its foot, so the front page
     shows it cropped to the headings and jerseys (focal at the top). */
  {
    id: "b-ph-kits",
    src: kitsPhoto.src,
    width: kitsPhoto.width,
    height: kitsPhoto.height,
    focal: { x: 50, y: 0 },
    tone: "#1d2213",
    alt: "BOCs klubbdrakter fra Kalas: race-design i gult og fritidsdesign i svart",
    caption: [text("Klubbdraktene fra Kalas")],
    nodeId: "b-boc",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* Children in club kit on the BMX track: the top of /barn-og-ungdom.
     bmx-barn.jpg is the club's bmx-barn.avif unedited, only saved as JPEG:
     the AVIF's static import came through with the wrong dimensions and
     stretched the picture. */
  {
    id: "b-ph-bmx-barn",
    src: bmxYouthPhoto.src,
    width: bmxYouthPhoto.width,
    height: bmxYouthPhoto.height,
    focal: { x: 50, y: 70 },
    tone: "#7d8a86",
    alt: "Barn i BOC-drakt sykler i en sving på BMX-banen mens publikum ser på",
    caption: [text("BMX-løp for barn i Bærum Sykkelpark")],
    nodeId: "b-bmx",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-bmx-air",
    src: bmxPhoto.src,
    width: bmxPhoto.width,
    height: bmxPhoto.height,
    focal: { x: 52, y: 48 },
    tone: "#79969a",
    alt: "BOC-ryttere i gul klubbdrakt under BMX-løp",
    caption: [text("BMX-løp med BOC")],
    nodeId: "b-bmx",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-bmx-berm",
    src: bmxPhoto.src,
    width: bmxPhoto.width,
    height: bmxPhoto.height,
    focal: { x: 52, y: 48 },
    tone: "#79969a",
    alt: "BOC-ryttere i gul klubbdrakt under BMX-løp",
    caption: [text("BMX-løp med BOC")],
    nodeId: "b-bmx-rekrutt",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },

  /* The club's own velodrome and Zwift illustrations. */
  {
    id: "b-ph-bane",
    src: velodromPhoto.src,
    width: velodromPhoto.width,
    height: velodromPhoto.height,
    focal: { x: 53, y: 58 },
    tone: "#8ca2ae",
    alt: "BOC-ryttere med banesykler samlet til instruksjon inne i Velodromen",
    caption: [text("BOC Meetup i Velodromen")],
    nodeId: "b-bane",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-zwift",
    src: zwiftPhoto.src,
    width: zwiftPhoto.width,
    height: zwiftPhoto.height,
    // The rider sits left of centre and the screen on the right; crops keep the rider.
    focal: { x: 32, y: 50 },
    tone: "#1d1a16",
    alt: "Rytter i BOC-drakt på sykkelrulle i et mørkt rom, med en TV som viser Zwift på veggen",
    caption: [text("Zwift hjemme i stua")],
    nodeId: "b-zwift",
    people: [],
    redactions: [],
    source: { provider: "upload" },
  },
  /* Jakob's own portrait: the Zwift group's real gruppeleder, uploaded
     directly rather than drawn from Unsplash like the invented volunteers. */
  {
    id: "b-ph-jakob",
    src: jakobPhoto.src,
    width: jakobPhoto.width,
    height: jakobPhoto.height,
    focal: { x: 50, y: 45 },
    cardStyle: "studio",
    background: "transparent",
    tone: "#ffffff",
    alt: "Portrett av gruppelederen for Zwift-gruppa: mann i gul BOC-drakt, hjelm og briller mot hvit bakgrunn",
    nodeId: "b-zwift",
    people: [{ personId: "bp-jakob", region: null }],
    redactions: [],
    source: { provider: "upload" },
  },
  /* Road Captains' own portraits, and ones from the board and the
     valgkomité, uploaded by the club like Jakob's. */
  {
    id: "b-ph-erik-schmidt",
    src: erikSchmidtPhoto.src,
    width: erikSchmidtPhoto.width,
    height: erikSchmidtPhoto.height,
    focal: { x: 50, y: 38 },
    tone: "#b9ab93",
    alt: "Portrett av Road Captain i BOC 1",
    nodeId: "b-boc1",
    people: [{ personId: "bp-erik-schmidt", region: null }],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-reidar-kveine",
    src: reidarKveinePhoto.src,
    width: reidarKveinePhoto.width,
    height: reidarKveinePhoto.height,
    focal: { x: 53, y: 35 },
    tone: "#8c8a52",
    alt: "Portrett av Road Captain i BOC 3",
    nodeId: "b-boc3",
    people: [{ personId: "bp-reidar-kveine", region: null }],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-trond-vidar-thomson",
    src: trondVidarThomsonPhoto.src,
    width: trondVidarThomsonPhoto.width,
    height: trondVidarThomsonPhoto.height,
    focal: { x: 50, y: 38 },
    tone: "#a8a39a",
    alt: "Portrett av Road Captain i BOC 4",
    nodeId: "b-boc4",
    people: [{ personId: "bp-trond-vidar-thomson", region: null }],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-esten-oversjoen",
    src: estenOversjoenPhoto.src,
    width: estenOversjoenPhoto.width,
    height: estenOversjoenPhoto.height,
    focal: { x: 55, y: 30 },
    tone: "#7d97a8",
    alt: "Portrett av Road Captain i BOC 2",
    nodeId: "b-boc2",
    people: [{ personId: "bp-esten-oversjoen", region: null }],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-christian",
    src: christianPhoto.src,
    width: christianPhoto.width,
    height: christianPhoto.height,
    focal: { x: 50, y: 40 },
    tone: "#b9b3a6",
    alt: "Portrett av styrelederen",
    nodeId: "b-boc",
    people: [{ personId: "bp-christian", region: null }],
    redactions: [],
    source: { provider: "upload" },
  },
  {
    id: "b-ph-stein-arne-lie",
    src: steinArneLiePhoto.src,
    width: steinArneLiePhoto.width,
    height: steinArneLiePhoto.height,
    focal: { x: 55, y: 38 },
    tone: "#8f9a5a",
    alt: "Portrett av et medlem av valgkomiteen",
    nodeId: "b-boc",
    people: [{ personId: "bp-stein-arne-lie", region: null }],
    redactions: [],
    source: { provider: "upload" },
  },
  /* Bane og innendørs */
];

/* ── Training and activities ──────────────────────────────────────────── */

function series({ d, on }: SeedCtx): TrainingSeries[] {
  const from = d(-35);
  const to = d(90);
  const s = (x: Omit<TrainingSeries, "from" | "to"> & Partial<Pick<TrainingSeries, "from" | "to">>): TrainingSeries => ({ from, to, ...x });

  return [
    /* Landevei */
    /* BOC 1–4: Tuesday and Thursday at 18.00 from Bekkestua torg
       (årsberetningen 2025), and the Sunday long ride at 10.00 from
       Kaffebrenneriet in Sandvika, where
       everyone meets and each group rides its own. Every week from April to
       October except July, the club's fellesferie — so each session is
       two series, April–June and August–October, and the week view, the
       club year and the group page all leave July empty. */
    ...["b-boc1", "b-boc2", "b-boc3", "b-boc4"].flatMap((nodeId) =>
      [
        { key: "tir", weekday: 2, title: "Fellestrening", start: "18:00", end: "20:00", venueId: "b-bekkestua" },
        { key: "tor", weekday: 4, title: "Fellestrening", start: "18:00", end: "20:00", venueId: "b-bekkestua" },
        { key: "son", weekday: 7, title: "Langtur", start: "10:00", end: "13:00", venueId: "b-kaffebrenneriet" },
      ].flatMap((slot) =>
        [
          { part: "var", from: on(4, 1), to: on(6, 30) },
          { part: "host", from: on(8, 1), to: on(10, 31) },
        ].map((period) =>
          s({
            id: `bs-${nodeId.slice(2)}-${slot.key}-${period.part}`,
            nodeId,
            title: slot.title,
            weekday: slot.weekday,
            start: slot.start,
            end: slot.end,
            venueId: slot.venueId,
            from: period.from,
            to: period.to,
            seasonal: true,
            clubYearGroupId: "b-landevei",
            clubYearLabel: "Landevei",
          }),
        ),
      ),
    ),
    s({
      id: "bs-ungdom-tir",
      nodeId: "b-ungdom",
      title: "Intervaller og teknikk",
      weekday: 2,
      start: "18:00",
      end: "19:30",
      venueId: "b-idrettspark",
      note: "Sammen med BSV Triatlon",
    }),
    s({ id: "bs-ungdom-fre", nodeId: "b-ungdom", title: "Langtur", weekday: 5, start: "18:00", end: "20:00", venueId: "b-idrettspark" }),
    s({ id: "bs-junior-tir", nodeId: "b-junior", title: "Intervaller", weekday: 2, start: "18:00", end: "19:30", venueId: "b-idrettspark" }),

    /* Terreng */
    s({
      id: "bs-terrengskolen",
      nodeId: "b-terrengskolen",
      title: "Terreng Rekrutt",
      weekday: 1,
      start: "18:00",
      end: "19:30",
      venueId: "b-eineasen",
      from: on(4, 7),
      to: on(10, 9),
      seasonal: true,
      clubYearGroupId: "b-terreng",
      clubYearLabel: "Terreng",
    }),
    /* Terreng 10+ rides on Mondays and Thursdays, 18.00–19.30: more technique on Mondays, more of a tour on trails on
       Thursdays (the group's own pages, October 2026). The season is from after Easter to the school's summer break,
       and from the start of school to the autumn break; the summer break is a break on the group, not a series. */
    s({
      id: "bs-terreng-barn-man",
      nodeId: "b-terreng-barn",
      title: "Terrengtrening",
      weekday: 1,
      start: "18:00",
      end: "19:30",
      venueId: "b-eineasen",
      from: on(4, 7),
      to: on(10, 9),
      seasonal: true,
      clubYearGroupId: "b-terreng",
      clubYearLabel: "Terreng",
    }),
    s({
      id: "bs-terreng-barn",
      nodeId: "b-terreng-barn",
      title: "Terrengtrening",
      weekday: 4,
      start: "18:00",
      end: "19:30",
      venueId: "b-vestmarka",
      from: on(4, 7),
      to: on(10, 9),
      seasonal: true,
      clubYearGroupId: "b-terreng",
      clubYearLabel: "Terreng",
    }),
    s({
      id: "bs-terreng-senior",
      nodeId: "b-terreng-senior",
      title: "Stitrening",
      weekday: 3,
      start: "18:00",
      end: "20:00",
      venueId: "b-kolsas",
      from: on(3, 1),
      to: on(11, 30),
      seasonal: true,
      clubYearGroupId: "b-terreng",
      clubYearLabel: "Terreng",
    }),
    s({
      id: "bs-terreng-tur",
      nodeId: "b-terreng-tur",
      title: "Turtempo på sti",
      weekday: 4,
      start: "18:00",
      end: "20:00",
      venueId: "b-vestmarka",
      from: on(3, 1),
      to: on(11, 30),
      seasonal: true,
      clubYearGroupId: "b-terreng",
      clubYearLabel: "Terreng",
    }),

    /* BMX — aldersgrupper med samme tider tirsdag og torsdag */
    ...[
      { id: "gr1", nodeId: "b-bmx-rekrutt", title: "BMX Gruppe 1", start: "18:00", end: "19:00" },
      { id: "gr2", nodeId: "b-bmx-racing", title: "BMX Gruppe 2", start: "18:00", end: "19:15" },
      { id: "gr3", nodeId: "b-bmx-voksen", title: "BMX Gruppe 3", start: "19:00", end: "20:30" },
    ].flatMap((group) =>
      [2, 4].map((weekday) =>
        s({
          id: `bs-bmx-${group.id}-${weekday}`,
          nodeId: group.nodeId,
          title: group.title,
          weekday,
          start: group.start,
          end: group.end,
          venueId: "b-sykkelpark",
          from: on(4, 1),
          to: on(11, 30),
          seasonal: true,
          clubYearGroupId: "b-bmx",
          clubYearLabel: "BMX",
        }),
      ),
    ),

    /* Banesykling og innendørs */
    s({
      id: "bs-bane",
      nodeId: "b-banegruppa",
      title: "Banetrening",
      weekday: 1,
      start: "18:30",
      end: "20:30",
      venueId: "b-velodromen",
      from: on(1, 1),
      to: on(12, 31, 1),
      seasonal: true,
      clubYearGroupId: "b-bane",
      clubYearLabel: "Banesykling",
    }),
    s({
      id: "bs-spinning-tir",
      nodeId: "b-spinning",
      title: "Spinning",
      weekday: 2,
      start: "19:00",
      end: "20:00",
      venueId: "b-gjonneshallen",
      from: on(10, 1),
      to: on(3, 31, 1),
      seasonal: true,
      clubYearGroupId: "b-spinning",
      clubYearLabel: "Spinning",
    }),
    s({
      id: "bs-spinning-tor",
      nodeId: "b-spinning",
      title: "Spinning",
      weekday: 4,
      start: "19:00",
      end: "20:00",
      venueId: "b-gjonneshallen",
      from: on(10, 1),
      to: on(3, 31, 1),
      seasonal: true,
      clubYearGroupId: "b-spinning",
      clubYearLabel: "Spinning",
    }),
    ...[1, 3].map((weekday) =>
      s({
        id: `bs-zwift-${weekday}`,
        nodeId: "b-zwift",
        title: "Zwift: felles intervalløkt",
        weekday,
        start: "19:00",
        end: "20:00",
        locationNote: "Meetup på Zwift",
        note: "«Stay together» er på, så alle holder følge",
        from: on(11, 1),
        to: on(3, 31, 1),
        seasonal: true,
        clubYearGroupId: "b-zwift",
        clubYearLabel: "Zwift",
      }),
    ),
  ];
}

function activities({ d, next, on }: SeedCtx): Activity[] {
  const spond = { kind: "spond" as const, label: "Svar i Spond", url: "https://spond.com" };
  return [
    {
      id: "b-act-km",
      nodeId: "b-sykkel",
      kind: "race",
      title: "Klubbmesterskap tempo",
      date: next(7),
      start: "11:00",
      end: "14:00",
      venueId: "b-idrettspark",
      description: "12 km tempo med start fra idrettsparken. Klasser fra 11 år, påmelding på stedet fra kl. 10.00.",
      status: "scheduled",
    },
    {
      id: "b-act-regionscup",
      nodeId: "b-bmx",
      kind: "race",
      title: "RegionsCup Øst #5 i Bærum Sykkelpark",
      date: d(5),
      start: "10:00",
      end: "16:00",
      venueId: "b-sykkelpark",
      description: "Klubben arrangerer på hjemmebane. Kiosk, speaker og klubbtelt – og dugnadsvakter hele uken før.",
      status: "scheduled",
      signup: spond,
    },
    {
      id: "b-act-karusell",
      nodeId: "b-terreng-senior",
      kind: "race",
      title: "Terrengkarusell, 4. runde",
      date: d(3),
      start: "18:00",
      end: "20:00",
      venueId: "b-vestmarka",
      status: "scheduled",
      signup: spond,
    },
    {
      id: "b-act-foreldremote",
      nodeId: "b-bmx",
      kind: "event",
      title: "Foreldremøte BMX",
      date: d(9),
      start: "18:30",
      end: "19:30",
      venueId: "b-sykkelpark",
      description: "Gjennomgang av høstens løp, dugnad og gruppeinndeling. Alle foresatte er velkomne.",
      status: "scheduled",
    },
    {
      id: "b-act-dugnad",
      nodeId: "b-boc",
      kind: "volunteer",
      title: "Banedugnad i Bærum Sykkelpark",
      date: d(12),
      start: "17:00",
      end: "20:00",
      venueId: "b-sykkelpark",
      description: "Vi rydder, raker og gjør banen klar før løpet. Klubben spanderer pizza.",
      status: "scheduled",
    },
    {
      id: "b-act-temakveld",
      nodeId: "b-boc",
      kind: "event",
      title: "Temakveld: vintervedlikehold av sykkel",
      date: d(21),
      start: "19:00",
      end: "20:30",
      venueId: "b-idrettspark",
      description: "Anton Sport viser vask, kjede og lagring gjennom vinteren. Åpent for alle medlemmer.",
      status: "scheduled",
    },

    /* The season as a whole */
    ...[
      { id: "b-act-mallorca-host", title: "Treningstur til Mallorca, høst", date: on(10, 10), endDate: on(10, 17) },
      { id: "b-act-mallorca-var", title: "Treningstur til Mallorca, vår", date: "2027-03-14", endDate: "2027-03-21" },
    ].map((trip): Activity => ({
      ...trip,
      nodeId: "b-landevei",
      kind: "camp",
      start: "08:00",
      locationNote: "Mallorca",
      locationDetail: "Hotel St Jordi, Platja de Palma",
      page: { href: "/mallorca", label: "Mer om Mallorca-turene" },
      description:
        "En uke med fellesturer i grupper på flere nivåer. Klubben har avtale med Hotel St Jordi på Platja de Palma, med rabatterte priser, og det er ofte opp mot 50 deltakere.",
      status: "scheduled",
    })),
    {
      id: "b-act-genus-open",
      nodeId: "b-boc",
      kind: "race",
      title: "GENUS OPEN by BOC",
      date: on(8, 19),
      start: "17:30",
      end: "21:00",
      locationNote: "Bogstad – Sørkedalen – Tryvann",
      description: "Klubbens eget ritt sammen med hovedsamarbeidspartneren, fra Bogstad opp til toppen av slalåmbakken.",
      page: { href: "/sykkelritt/genus-open", label: "Mer om Genus Open" },
      status: "scheduled",
    },
    {
      id: "b-act-nm-utfor",
      nodeId: "b-downhill",
      kind: "race",
      title: "NM utfor",
      date: on(8, 9),
      endDate: on(8, 10),
      start: "09:00",
      locationNote: "Drammen skisenter",
      description: "To dager i den tekniske NM-løypa, med klubbens ryttere i flere klasser.",
      status: "scheduled",
    },
    {
      id: "b-act-sesongavslutning",
      nodeId: "b-terreng",
      kind: "event",
      title: "Sesongavslutning terreng",
      date: d(26),
      start: "17:00",
      end: "20:00",
      venueId: "b-eineasen",
      description: "Kort treningsøkt, konkurranse i balanse og moro på terrengsløyfa, før grilling og kake.",
      status: "scheduled",
    },
  ];
}

/* ── Races ────────────────────────────────────────────────────────────────
   The races members ride together, most of them in the turritt or master
   classes. Dates are the organisers' own for the latest edition published
   (checked September 2026 in EQ Timing and on the race sites); the club year
   projects next season's edition from them. Genus Open is the club's own
   race and follows the seeded season like the rest of the club's dates. */

/* The rides each road group trains towards and enters together, from the
   groups' plans for 2026 in årsberetningen 2025. */
const BOC_1_TO_3 = ["b-boc1", "b-boc2", "b-boc3"];

/**
 * The tours the club recommends (/anbefalte-turer). Length and climbing are typed in from the route on Strava, which is
 * linked; nothing is read from Strava. More are added in admin (/admin/turer), with their pictures.
 */
function routes(): RecommendedRoute[] {
  return [
    {
      id: "t-baerumsrunden-fra-sandvika",
      nodeId: "b-landevei",
      name: "Bærumsrunden fra Sandvika",
      stravaUrl: "https://www.strava.com/routes/3545185782562360126",
      distanceKm: 61,
      elevationM: 725,
      photoIds: ["b-ph-route-baerumsrunden"],
    },
    {
      id: "t-sant-salvador",
      nodeId: "b-landevei",
      name: "Sant Salvador",
      stravaUrl: "https://www.strava.com/routes/3545193952137368806",
      distanceKm: 111,
      elevationM: 928,
      mallorca: true,
      photoIds: ["b-ph-route-sant-salvador"],
    },
  ];
}

function races({ on }: SeedCtx): Race[] {
  const road = (r: Omit<Race, "nodeId">): Race => ({ nodeId: "b-landevei", ...r });
  const mtb = (r: Omit<Race, "nodeId">): Race => ({ nodeId: "b-terreng", ...r });
  return [
    road({ id: "r-enebakk", name: "Enebakk Rundt", date: "2026-05-01", place: "Skullerud – Enebakk", organiser: "IK Hero", groupIds: BOC_1_TO_3 }),
    road({ id: "r-follo", name: "Follorittet", date: "2026-05-10", place: "Ås", organiser: "Follo Sykkelklubb" }),
    road({ id: "r-ceres", name: "Ceresrittet", date: "2026-05-10", place: "Romerike", organiser: "SK Ceres" }),
    road({ id: "r-nordmarka", name: "Nordmarka Rundt", date: "2026-05-24", place: "Årvoll skole, Oslo" }),
    road({ id: "r-randsfjorden", name: "Randsfjorden Rundt", date: "2026-05-30", place: "Brandbu", groupIds: BOC_1_TO_3 }),
    road({
      id: "r-tyrifjorden",
      photoId: "b-ph-tyrifjorden-rundt",
      name: "Tyrifjorden Rundt",
      date: "2026-06-07",
      place: "Sandvika – rundt Tyrifjorden",
      organiser: "Bærum og Omegn Cykleklubb",
      ownEvent: true,
      groupIds: ["b-boc3", "b-boc4"],
    }),
    road({
      id: "r-vattern",
      name: "Vätternrunden",
      date: "2026-06-13",
      place: "Motala, rundt Vättern",
      url: "https://www.vatternrundan.se",
      groupIds: ["b-boc1", "b-boc2"],
    }),
    /* Styrkeprøven AS arranges it, and the club is its largest shareholder, so it counts among the club's own rides (ownEvent).
       Styrkeprøven is several distances in one weekend; the groups ride
       different ones. Both start on the Saturday around 20 June: in 2027,
       Saturday 19 June (the organiser's weekend is 18–20 June). */
    road({
      id: "r-styrkeproven-to",
      name: "Styrkeprøven Trondheim–Oslo",
      date: "2027-06-19",
      place: "Trondheim – Oslo",
      organiser: "Styrkeprøven AS",
      ownEvent: true,
      url: "https://styrkeproven.no",
      groupIds: ["b-boc3"],
    }),
    road({
      id: "r-styrkeproven-lo",
      name: "Styrkeprøven Lillehammer–Oslo",
      date: "2027-06-19",
      place: "Lillehammer – Oslo",
      organiser: "Styrkeprøven AS",
      ownEvent: true,
      url: "https://styrkeproven.no",
      groupIds: ["b-boc3", "b-boc4"],
    }),
    road({ id: "r-oyeren", name: "Øyeren Rundt", date: "2026-08-09", place: "Fjerdingby, Rælingen", groupIds: ["b-boc1"] }),
    road({
      id: "r-genus-open",
      photoId: "b-ph-genus-open",
      photoIds: [
        "b-ph-genus-open-hans-raavand",
        "b-ph-genus-open-05102",
        "b-ph-genus-open-04742",
        "b-ph-genus-open-04879",
        "b-ph-genus-open-05116",
        "b-ph-genus-open-04948",
        "b-ph-genus-open-05058",
        "b-ph-genus-open-mikkel-olsson",
        "b-ph-genus-open-05069",
        "b-ph-genus-open-04913",
        "b-ph-genus-open-05128",
        "b-ph-genus-open-jon-amundsen",
        "b-ph-genus-open-05070",
      ],
      name: "Genus Open by BOC",
      date: on(8, 19),
      place: "Bogstad – Sørkedalen – Tryvann",
      ownEvent: true,
      page: { href: "/sykkelritt/genus-open", label: "Mer om Genus Open" },
    }),
    road({ id: "r-2-mila", name: "2-Mila", date: "2026-08-23", place: "Gamle Mossevei", format: "Temporitt", organiser: "IK Hero" }),
    mtb({ id: "r-grenserittet", name: "Grenserittet", date: "2026-08-15", place: "Strömstad – Halden" }),
    mtb({ id: "r-birken", name: "Birkebeinerrittet", date: "2026-08-29", place: "Rena – Lillehammer" }),
  ].map((race): Race => {
    const key = RACE_PAGE_OF[race.id];
    const page = key && RACE_PAGES[key];
    if (page)
      return {
        ...race,
        slug: page.slug,
        info: page.info,
        page: { href: `/sykkelritt/${page.slug}`, label: `Mer om ${page.slug === "styrkeproven" ? "Styrkeprøven" : race.name}` },
      };
    // The rest of the rides share one page, «Andre ritt», each under its own heading.
    return race.page ? race : { ...race, page: { href: `/sykkelritt/andre-ritt#${race.id}`, label: `Mer om ${race.name}` } };
  });
}

/* ── News ─────────────────────────────────────────────────────────────────
   Headlines, dates and bylines are the club's own, from baerumock.no/news.
   The text under each is a short summary written for the prototype, and the
   slug never carries a person's name (see articleSlug in lib/content.ts). */

interface NewsInput {
  id: string;
  slug: string;
  nodeId: string;
  title: string;
  lead: string;
  body: string[];
  author: string;
  date: string;
  photo?: string;
  home?: boolean;
  /** Structured body (headings, lists, links) for a notice that is more than paragraphs. */
  blocks?: Block[];
}

const link = (text: string, href: string): Inline => ({ type: "link", text, href });
const t = text;

/* The partner deal with Anton Sport, as the club sent it to members. */
const ANTON_CLUB_URL = "https://www.antonsport.no/klubbmedlemskap/99900325";
const antonSportBenefits: Block[] = [
  { type: "heading", text: "Slik gjør du det" },
  {
    type: "list",
    ordered: true,
    items: [
      [t("Trykk på denne lenken: "), link("antonsport.no/klubbmedlemskap", ANTON_CLUB_URL), t(".")],
      [t("Er du medlem i Anton Club fra før? Da logger du inn via lenken, og velger ja på spørsmål om du vil legge til klubbavtalen til profilen din.")],
      [
        t(
          "Er du ikke medlem av Anton Club fra før? Da trykker du på «Bli medlem» via lenken, registrerer deg, og velger ja på spørsmål om du vil legge til klubbavtalen til profilen din.",
        ),
      ],
    ],
  },
  para([
    t("Fiks ferdig! Du får nå alltid BOCs medlemsfordeler når du oppgir telefonnummeret ditt i Anton Sports butikker, eller logger inn på profilen din på "),
    link("antonsport.no", "https://www.antonsport.no"),
    t("."),
  ]),
  para([t("Kontaktperson hos Anton Sport Bekkestua som kjenner avtalen med BOC: Mattis Andersen.")]),
  { type: "heading", text: "Medlemsfordeler i Anton Sport" },
  {
    type: "list",
    items: [
      [t("20 % bonus i Anton Club. Gjelder i alle Anton Sport-butikker og på "), link("antonsport.no", "https://www.antonsport.no"), t(".")],
      [t("Egen serviceavtale med fastpris på gull- og sølvservice. Gjelder kun hos Anton Sport Bekkestua og Milslukern.")],
      [t("5 % kickback til klubben: 5 % av alt du handler som medlem går direkte tilbake til BOC.")],
    ],
  },
  { type: "heading", text: "Hva er bonus?" },
  para([
    t(
      "Bonus er noe Anton Sport gir medlemmene tilbake for alle kjøp av varer til ordinær pris. Det fungerer som en slags Anton-penger du kan kjøpe andre varer og tjenester for. Bonusen regnes alltid i kroner: 100 kroner i bonus tilsvarer 100 kroner. Du finner din personlige bonus på alle produktene i nettbutikken, og du kan alltid se hvor mye bonus du har tjent opp på profilen din.",
    ),
  ]),
  { type: "heading", text: "Er bonus det samme som rabatt?" },
  para([
    t(
      "Ikke helt. Bonus er litt som å få en tilgodelapp: bonusen du samler opp, kan du bruke som betalingsmiddel på en senere handel, mens rabatt er et fratrekk i prisen når du handler.",
    ),
  ]),
  { type: "heading", text: "Serviceavtale" },
  para([
    t("Service på sykkelen kan du få gjort både hos Anton Sport Bekkestua og hos Milslukern. Reserver time her: "),
    link("antonsport.no/bikefolder", "https://www.antonsport.no/bikefolder"),
    t("."),
  ]),
  para([
    t("Hva som inngår i sølv- og gullservice, og vilkårene for avtalen, står i "),
    link("BOCs serviceavtale (PDF)", "https://spond.com/storage/upload/F6EEC0F9DC58AC9102A8E6089F535006/1771887013_3FDE0798/BOC_Service.pdf"),
    t("."),
  ]),
  { type: "heading", text: "Bli med!" },
  para([
    t("Å være medlem i Anton Club gjennom BOC gir fordeler både for deg og for klubben. Ta steget i dag, og vær med på å støtte BOC samtidig som du sparer penger. "),
    link("Bli medlem i Anton Club", ANTON_CLUB_URL),
    t("."),
  ]),
];

export const BOC_BENEFITS_SLUG = "medlemsfordeler-hos-anton-sport";

/* NorgesCup 2026: the results as the club reported them, retold for the
   prototype. Every rider is a mention, so anonymising one leaves the
   neutral phrase in their place. */
const norgescupBmx: Block[] = [
  para([t("Med sesongavslutningen på Sviland er NorgesCupen 2026 kjørt ferdig, og sammenlagtlista har flere BOC-ryttere helt i toppen.")]),
  { type: "heading", text: "Pallen sammenlagt" },
  {
    type: "list",
    items: [
      [m("bp-jorgen-lillemoen", "Jørgen Lillemoen", "En BOC-rytter"), t(" – 1. plass, og klassevinner")],
      [m("bp-valters-zabelis", "Valters Zabelis", "En BOC-rytter"), t(" – 2. plass")],
      [m("bp-ludvig-lier-tonne", "Ludvig Lier Tønne", "En BOC-rytter"), t(" – 3. plass")],
    ],
  },
  { type: "heading", text: "Like bak" },
  {
    type: "list",
    items: [
      [m("bp-nikolai-houge-haaland", "Nikolai Houge-Haaland", "En BOC-rytter"), t(" – 4. plass")],
      [m("bp-elias-haveland", "Elias Haveland", "En BOC-rytter"), t(" – 4. plass")],
      [m("bp-marcus-haugen", "Marcus Haugen", "En BOC-rytter"), t(" – 7. plass")],
    ],
  },
  para([
    t("Siste runde på Sviland ga også en fin avslutning for de yngre: i klassen 11–12 år kjørte "),
    m("bp-ulrik-krydsby", "Ulrik Krydsby", "en av våre ryttere"),
    t(" inn til 2. plass. Det lover godt for rytterne som kommer etter de etablerte."),
  ]),
  para([t("Gratulerer til alle BOC-rytterne med en sterk sesong i NorgesCupen!")]),
];

const NEWS: NewsInput[] = [
  /* Three posts about Bærum Sykkelpark from the chair's e-mail of 20 December 2026 (Christian Adriaenssens), which asked for
     them on the front page and at the top of the park's page. «Sykkelpark» in each title puts them on that page
     (InfoPage.newsAbout). The amounts are his. */
  {
    id: "b-a-sykkelpark-anleggsplan",
    slug: "sykkelparken-i-anleggsplanen-2027-2030",
    nodeId: "b-boc",
    title: "Bærum Sykkelpark: terrengløyper, tribune og pumptrack er med i kommunens anleggsplan",
    lead: "Tre av delprosjektene i Bærum Sykkelpark er med i Bærum kommunes anleggsplan for 2027–2030, og terrengløypene får de første kommunale midlene allerede i 2027.",
    body: [],
    blocks: [
      p("Terrengsykkelløypene, sosialområdet med tribune og UCI-pumptracken i Bærum Sykkelpark er med i Bærum kommunes anleggsplan for 2027–2030."),
      ul(
        "Terrengsykkelløypene får 2 millioner kroner fra kommunen i 2027 og 1 million kroner i 2028.",
        "UCI-pumptracken ligger inne med 3 millioner kroner i 2029.",
        "Sosialområdet med tribune er med i planen, foreløpig uten år.",
      ),
      p(
        "De andre delprosjektene ligger i kommunens langsiktige plan, og klubben arbeider for å få dem frem i køen. Les mer om ",
        a("planene for Bærum Sykkelpark", "/klubben/baerum-sykkelpark"),
        ".",
      ),
    ],
    author: "bu-jakob",
    date: "2026-12-20",
    photo: "b-ph-sykkelpark-1",
    home: true,
  },
  {
    id: "b-a-sykkelpark-fylkeskommunen",
    slug: "stotte-fra-akershus-fylkeskommune-til-terrengloypene",
    nodeId: "b-boc",
    title: "Bærum Sykkelpark: 1,4 millioner kroner fra Akershus fylkeskommune til terrengløypene",
    lead: "Akershus fylkeskommune støtter terrengsykkelløypene i Bærum Sykkelpark med 1,4 millioner kroner.",
    body: [],
    blocks: [
      p(
        "Klubben søkte Akershus fylkeskommune om støtte til inkluderende idrettsanlegg, og har fått 1,4 millioner kroner til terrengsykkelløypene i Bærum Sykkelpark. Løypene skal gi barn og unge et trygt og oversiktlig sted å trene, og blir et tilbud for hele nærmiljøet.",
      ),
      p("Søknaden til Sparebankstiftelsen DNB nådde dessverre ikke opp denne gangen. Klubben søker på nytt før neste frist i februar."),
      p("Les mer om ", a("terrengsykkelløypene og de andre delprosjektene", "/klubben/baerum-sykkelpark#terrengloyper"), "."),
    ],
    author: "bu-jakob",
    date: "2026-12-20",
    home: true,
  },
  {
    id: "b-a-sykkelpark-peppes",
    slug: "peppes-kolsas-ny-sponsor-for-sykkelparken",
    nodeId: "b-boc",
    title: "Peppes Kolsås blir sponsor for Bærum Sykkelpark",
    lead: "Peppes Kolsås støtter drift og vedlikehold av Bærum Sykkelpark, og BOC-medlemmer får 20 % rabatt når de henter pizza på Kolsås.",
    body: [],
    blocks: [
      p("Peppes Kolsås har inngått en sponsoravtale med BOC. Midlene er øremerket drift og vedlikehold av Bærum Sykkelpark."),
      // The member benefit is point 3.4 of the agreement, as Christian sent it on 21 December 2026.
      h("Rabatt for medlemmer"),
      p(
        "Som medlem i BOC får du 20 % rabatt når du henter pizza hos Peppes Pizza Kolsås. Vis frem gyldig medlemskap når du henter. Rabatten gjelder for opptil 3 store pizzaer per bestilling.",
      ),
      p("Tusen takk til Peppes Kolsås for at dere vil være med og bygge sykkelmiljøet i Bærum!"),
      p("Vil du eller bedriften din også støtte parken? Se ", a("de som står bak sykkelparken", "/klubben/baerum-sykkelpark#stottespillere"), "."),
    ],
    author: "bu-jakob",
    date: "2026-12-20",
    home: true,
  },
  {
    id: "b-a-norgescup-bmx",
    slug: "sammenlagt-norgescupen-bmx-2026",
    nodeId: "b-bmx",
    title: "Sterke sammenlagtresultater for BOC BMX i NorgesCupen 2026",
    lead: "Sesongen ble avsluttet på Sviland, og sammenlagt i NorgesCupen endte flere BOC-ryttere på pallen og like bak.",
    body: [],
    blocks: norgescupBmx,
    author: "bu-thelia",
    date: "2026-09-22",
    photo: "b-ph-bmx-norgescup",
    home: true,
  },
  {
    id: "b-a-anton-club",
    slug: BOC_BENEFITS_SLUG,
    nodeId: "b-boc",
    title: "Bli medlem i Anton Club knyttet til BOC",
    lead: "Bli medlem i Anton Club, så skaffer du deg gode fordeler hos vår partner Anton Sport samtidig som du støtter BOC.",
    body: [],
    blocks: antonSportBenefits,
    author: "bu-christian",
    date: "2026-02-24",
  },
  {
    id: "b-a-utfor-nc",
    slug: "topplassering-i-norgescupen-i-utfor",
    nodeId: "b-downhill",
    title: "Topplasseringer på BOCs Ulrik Gerner",
    lead: "Klubbens utforrytter vant runde 2 av Norgescupen på Trysil i klassen M Senior.",
    body: [
      "Vinnertiden ble 3.34 i en løype der de fleste tapte tid i de tekniske partiene øverst.",
      "Resultatet følger opp en solid plassering i årets NM, og lover godt for utformiljøet i klubben.",
    ],
    author: "bu-anders-anker-rasch",
    date: "2026-09-01",
    photo: "b-ph-ulrik-gerner",
    home: true,
  },
  {
    id: "b-a-nm-bmx",
    slug: "seks-pallplasser-i-nm-bmx",
    nodeId: "b-bmx",
    title: "Fine prestasjoner fra BOC BMX under NM",
    lead: "Klubben stilte med en liten tropp på Klepp, og kjørte inn til seks pallplasser og ett NM-gull.",
    body: [
      "I Boys 14 tok klubben både gull og bronse i samme klasse, og flere av de yngste rytterne kjørte sine første NM-heat.",
      "Trenerne trekker fram at hele troppen forbedret startene sine gjennom helgen.",
    ],
    author: "bu-thelia",
    date: "2026-06-20",
    photo: "b-ph-bmx-air",
    home: true,
  },
  {
    id: "b-a-aremark",
    slug: "sterk-helg-i-aremark-og-rade",
    nodeId: "b-bmx",
    title: "Sterk helg for BMX gruppen – topp innsats i Aremark og Råde",
    lead: "RegionsCup i Aremark lørdag og regionsmesterskap i Råde søndag ga mange pallplasser.",
    body: [
      "Klubben stilte med bred tropp begge dager, og flere ryttere kjørte seg til finale i sine klasser.",
      "Foresatte stilte som funksjonærer i depot og på kiosk gjennom helgen.",
    ],
    author: "bu-thelia",
    date: "2026-06-07",
    photo: "b-ph-landevei-group",
  },
  {
    id: "b-a-bruksmarked",
    slug: "bmx-bruksmarked-under-treningen",
    nodeId: "b-bmx",
    title: "BMX Mini Bruksmarked torsdag 21.mai",
    lead: "Ta med utstyr og klær du vil selge eller bytte, så rigger vi opp fra kl. 18.30.",
    body: [
      "Markedet holder til ved klubbhuset mens treningen pågår. Foresatte hjelper til med rigging og salg.",
      "Har du utstyr barna har vokst fra, er dette en enkel måte å sende det videre i klubben.",
    ],
    author: "bu-thelia",
    date: "2026-05-20",
  },
  {
    id: "b-a-rekruttsykling",
    slug: "rekruttsykling-bmx-6-mai",
    nodeId: "b-bmx-rekrutt",
    title: "Rekruttsykling BMX 6.mai kl 18.00",
    lead: "Åpen økt for alle som vil prøve BMX, uansett nivå og alder.",
    body: [
      "Trenerne tar imot på banen og deler inn i grupper. Klubben låner ut hjelm og beskyttelse til dem som trenger det.",
      "Møt opp i god tid, så rekker vi en runde på banen før økten starter.",
    ],
    author: "bu-thelia",
    date: "2026-05-06",
    photo: "b-ph-bmx-berm",
  },
  {
    id: "b-a-sesongapning-bmx",
    slug: "sesongapning-for-bmx-lop",
    nodeId: "b-bmx",
    title: "Sesongåpning for BMX‑løp",
    lead: "Elleve ryttere fra klubben var på startstreken i sesongens første løp i Region Øst.",
    body: [
      "De yngste klassene kjørte sine første løp for året, og klubben hadde ryttere i finale i flere aldersklasser.",
      "Arrangementet ble gjennomført i fint vær og med god stemning i depot.",
    ],
    author: "bu-thelia",
    date: "2026-04-20",
  },
  {
    id: "b-a-lokale-lop",
    slug: "lokale-bmx-lop-2026",
    nodeId: "b-bmx",
    title: "Lokale BMX løp 2026",
    lead: "Oversikt over løpene i regionen gjennom sesongen, fra Gresshoppa i april til halloweenløpet i november.",
    body: [
      "Alle løp til og med 12 år er barneleker, uten rangering. Klubben stiller med telt, kiosk og lagleder på de fleste løpene.",
      "Invitasjon og påmelding legges ut i Spond i forkant av hvert løp.",
    ],
    author: "bu-thelia",
    date: "2026-04-18",
    home: true,
  },
  {
    id: "b-a-foreldremote-bmx",
    slug: "bmx-foreldremote-14-april",
    nodeId: "b-bmx",
    title: "BMX Foreldremøte 14.april kl 18.30",
    lead: "Foreldremøte på klubbhuset om sesongen, dugnad og gruppeinndeling.",
    body: ["Vi går gjennom treningstider, løpskalender og hvilke oppgaver klubben trenger hjelp til gjennom sesongen."],
    author: "bu-thelia",
    date: "2026-04-14",
  },
  {
    id: "b-a-sesongstart-terreng",
    slug: "sesongstart-terreng",
    nodeId: "b-terreng",
    title: "Sesongstart Terreng",
    lead: "Treningene starter opp igjen mandag 13. april, og hele vårens økter ligger i Spond.",
    body: [
      "Oppmøtested varierer mellom gruppene, og noen økter er ikke låst ennå. Følg med i Spond for detaljer.",
      "Det kommer flere arrangementer utover våren: spesialtreninger, turer og mekkekveld på klubbhuset.",
    ],
    author: "bu-anders-anker-rasch",
    date: "2026-04-08",
    photo: "b-ph-downhill",
    home: true,
  },
  {
    id: "b-a-sesongstart-bmx",
    slug: "sesongstart-2026-bmx",
    nodeId: "b-bmx",
    title: "Sesongstart 2026 – BMX",
    lead: "Datoene før oppstart: banedugnad, klubbhusdugnad, påsketreff, treningsstart og foreldremøte.",
    body: [
      "Treningene starter 9. april, etter to dugnadskvelder på bane og klubbhus i slutten av mars.",
      "Treningstider og gruppeinndeling publiseres fortløpende. Nye og gamle medlemmer er like velkomne.",
    ],
    author: "bu-thelia",
    date: "2026-03-21",
  },
  {
    id: "b-a-anton-sport",
    slug: "ny-samarbeidspartner-anton-sport",
    nodeId: "b-boc",
    title: "Ny samarbeidspartner",
    lead: "Anton Sport overtar som klubbens partner på utstyr og verksted.",
    body: [
      "Den forrige avtalen tok slutt da samarbeidspartneren valgte å trappe ned på sykkel.",
      "Den nye avtalen gir medlemmene fordelaktige priser på utstyr og tilgang til verksted med erfarne mekanikere.",
    ],
    author: "bu-christian",
    date: "2026-02-24",
    photo: "b-ph-bmx-berm",
  },
  {
    id: "b-a-klubbtoy",
    slug: "klubbtoy-med-tidlig-leveranse",
    nodeId: "b-boc",
    title: "Klubbtøy for tidlig leveranse i 2026",
    lead: "Kalas har åpnet et nytt bestillingsvindu, med levering i god tid før sesongen.",
    body: [
      "Bestillingsvinduet er åpent til og med 4. januar, med estimert forsendelse i begynnelsen av mars.",
      "Trenger du nytt tøy til klubbturen til Mallorca, er dette sjansen.",
    ],
    author: "bu-christian",
    date: "2025-12-15",
    photo: "b-ph-landevei-group",
  },
  {
    id: "b-a-spinning",
    slug: "spinning-i-gjonneshallen-for-alle",
    nodeId: "b-spinning",
    title: "BOC Spinning - tilbud for alle!",
    lead: "Spinningtimene i Gjønneshallen er i gang igjen, med instruktører fra klubben.",
    body: [
      "Det er økter både tirsdag og torsdag gjennom vinteren, og timene er åpne for alle medlemmer.",
      "Utesesongen er på hell, og spinning er en enkel måte å holde beina i gang til våren.",
    ],
    author: "bu-christian",
    date: "2025-10-21",
    photo: "b-ph-spinning",
    home: true,
  },
  {
    id: "b-a-regionscup-hjemme",
    slug: "regionscup-pa-hjemmebane",
    nodeId: "b-bmx",
    title: "BMX-helg med full fart: RegionsCup #3 og #4 hos BOC og Moss!",
    lead: "122 ryttere til start i Bærum Sykkelpark, og rundt 350 personer innom anlegget gjennom dagen.",
    body: [
      "Klubben arrangerte RegionsCup Øst #3 på hjemmebane, med kiosk, klubbtelt og speaker på plass.",
      "Dagen etter fortsatte helgen med løp i Moss. En stor takk til alle frivillige som sto på hele uken i forkant.",
    ],
    author: "bu-thelia",
    date: "2025-10-11",
    photo: "b-ph-bmx-air",
  },
  {
    id: "b-a-avslutning-terreng",
    slug: "sesongavslutning-terreng-2025",
    nodeId: "b-terreng",
    title: "Sesongavslutning Terreng",
    lead: "Sesongen ble rundet av på Eineåsen med kort økt, konkurranser og grilling.",
    body: [
      "Terrenggruppene har hatt høyt aktivitetsnivå gjennom hele sesongen, med turer, spesialtreninger og ritt.",
      "Selv om de faste ettermiddagstreningene er over, fortsetter turer og økter gjennom vinteren.",
    ],
    author: "bu-anders-anker-rasch",
    date: "2025-10-09",
    photo: "b-ph-terreng-berm",
  },
  {
    id: "b-a-genus-open",
    slug: "genus-open-by-boc-2025",
    nodeId: "b-boc",
    title: "OSLO's RÅESTE - GENUS OPEN by BOC - 2025",
    lead: "Klubbens eget ritt ble arrangert for sjuende gang, fra Bogstad gjennom Sørkedalen og opp til Tryvann.",
    body: [
      "Løypa går fra Bogstad badeplass inn til vendepunktet i Sørkedalen, før den siste stigningen på grusvei opp til toppen av slalåmbakken.",
      "Rittet arrangeres sammen med klubbens hovedsamarbeidspartner, og det ble kåret vinnere i flere klasser.",
    ],
    author: "bu-christian",
    date: "2025-08-21",
    photo: "b-ph-landevei-coast",
  },
  {
    id: "b-a-nm-utfor",
    slug: "pallplasser-i-nm-i-utforsykling",
    nodeId: "b-downhill",
    title: "Unge talenter fra Bærum på toppen av pallen i Norgesmesterskapet i utforsykling",
    lead: "To av klubbens unge ryttere kjørte seg til pallplass i den tekniske NM-løypa i Drammen.",
    body: [
      "Løypa bød på smale partier, store hopp og vanskelige steinseksjoner, og krevde like mye hode som fart.",
      "Resultatene viser at utformiljøet i klubben har vokst seg sterkt de siste sesongene.",
    ],
    author: "bu-christian",
    date: "2025-08-17",
    photo: "b-ph-downhill",
  },
  {
    id: "b-a-sommersesong-bmx",
    slug: "sterk-sommersesong-for-bmx",
    nodeId: "b-bmx",
    title: "Sterk sommersesong for BOC BMX – 3 store løp med imponerende innsats",
    lead: "NM i Moss, EuropaCup i Ängelholm og VM i København på rad og rekke.",
    body: [
      "Klubbens ryttere har levert både nasjonalt og internasjonalt gjennom sommeren.",
      "Oppsummeringene fra hvert av de tre løpene ligger som egne saker her på nyhetssidene.",
    ],
    author: "bu-thelia",
    date: "2025-08-10",
    photo: "b-ph-landevei-group",
  },
  {
    id: "b-a-vm-bmx",
    slug: "vm-bmx-i-kobenhavn",
    nodeId: "b-bmx",
    title: "Verdensmesterskap BMX – København, 28. juli–2. august: flere i 16-delsfinale!",
    lead: "Klubben stilte med sju ryttere i Challenge-klassen, og flere tok seg videre fra innledende heat.",
    body: [
      "Mesterskapet gikk over fire dager for Challenge-utøverne, med 56 norske ryttere til start totalt.",
      "For flere av klubbens ryttere var dette det første internasjonale mesterskapet.",
    ],
    author: "bu-thelia",
    date: "2025-08-09",
    photo: "b-ph-bmx-air",
  },
  {
    id: "b-a-europacup",
    slug: "europacup-i-angelholm",
    nodeId: "b-bmx",
    title: "EuropaCup #9 og #10 – Ängelholm, Sverige: Kurt tar seier i Cruiser 45+!",
    lead: "Over 800 ryttere fra hele Europa, og seier til klubben i Cruiser 45+.",
    body: [
      "Løpene gikk på en moderne bane med både fem og åtte meters startrampe og krevende pro-seksjoner.",
      "Flere av klubbens unge ryttere fikk verdifull erfaring i sterke felt.",
    ],
    author: "bu-thelia",
    date: "2025-08-08",
    photo: "b-ph-bmx-berm",
  },
];

/* Member stories behind the front page's example quotes (Club.testimonials):
   one short portrait each, written for the prototype about the invented demo
   riders and marked as examples on the page. Every mention of the member is
   a mention, so anonymising them leaves the neutral phrase. Kept out of the
   news lists (Article.memberStory). */
interface MemberStoryInput {
  personId: string;
  slug: string;
  nodeId: string;
  photoId: string;
  date: string;
  name: string;
  neutral: string;
  title: string;
  lead: string;
  before: string;
  quote: string;
  after: string;
}

const MEMBER_STORIES: MemberStoryInput[] = [
  {
    personId: "bp-demo-rebekka",
    slug: "medlem-rebekka-junior",
    nodeId: "b-junior",
    photoId: "b-ph-demo-rebekka",
    date: "2026-09-02",
    name: "Rebekka",
    neutral: "En av juniorene",
    title: "s første ritt",
    lead: " sykler i juniorgruppa på Landevei, og stilte på sitt første ritt i sommer sammen med resten av gruppa.",
    before: "Juniorene trener intervaller fra Bærum Idrettspark på tirsdager og kjører langtur med resten av klubben i helgene. Mange av dem kom fra ungdomsgruppa.",
    quote: "Juniorgruppa ga meg både treningskompiser og mitt første ritt. Det hadde jeg aldri turt å stille på alene.",
    after: "På lørdagene sykler hun ofte langtur med BOC 2. Det er lett å bytte gruppe fra tur til tur, og ingen trenger å melde seg ut av den ene for å prøve den andre.",
  },
  {
    personId: "bp-demo-sander",
    slug: "medlem-sander-bmx",
    nodeId: "b-bmx-voksen",
    photoId: "b-ph-demo-sander",
    date: "2026-09-12",
    name: "Sander",
    neutral: "En av BMX-rytterne",
    title: " og startgrinda",
    lead: " begynte på BMX som sjuåring. I dag trener han med Gruppe 3 i Bærum Sykkelpark to kvelder i uka.",
    before:
      "Det første året handlet mest om å komme seg rundt banen uten å gå av sykkelen. Nå øver gruppa på starter, svinger og hopp, og trenerne deler inn etter hva hver enkelt er klar for.",
    quote: "Det beste er startgrinda. Når den faller, er det bare å tråkke så hardt du kan. Og etter treningen får vi is.",
    after: "Når klubben arrangerer RegionsCup på hjemmebane, står foreldrene som funksjonærer i depot og på kiosken, mens rytterne kjører heat etter heat.",
  },
  {
    personId: "bp-demo-magnus",
    slug: "medlem-magnus-downhill",
    nodeId: "b-downhill",
    photoId: "b-ph-demo-magnus",
    date: "2026-09-08",
    name: "Magnus",
    neutral: "En av utforrytterne",
    title: " viser vei på Kolsås",
    lead: " kom til Downhill – Enduro fra terrenggruppa for barn og ungdom. Nå er han en av dem de nye følger etter.",
    before: "Utforgruppa trener på Kolsås og reiser på fellesturer til Drammen og Hafjell. Det tekniske lærer man best ved å kjøre bak noen som har kjørt linja før.",
    quote: "Jeg lærte å kjøre bratt sammen med folk som var litt bedre enn meg. Nå er det jeg som viser de nye linjene på Kolsås.",
    after: "Fullface-hjelm og beskyttelse er påbudt på alle utforøkter, og klubben har noe utstyr til utlån for dem som vil prøve først.",
  },
  {
    personId: "bp-demo-camilla",
    slug: "medlem-camilla-boc4",
    nodeId: "b-boc4",
    photoId: "b-ph-demo-camilla",
    date: "2026-08-20",
    name: "Camilla",
    neutral: "En av rytterne på BOC 4",
    title: " startet i BOC 4",
    lead: " kjøpte sin første landeveissykkel i fjor, og ble med i BOC 4 samme vår.",
    before:
      "BOC 4 holder 24–27 km/t og er gruppa for deg som er ny på landevei eller vil sykle sosialt. Gruppa møtes på Bekkestua torg tirsdag og torsdag, og kjører langtur fra Kaffebrenneriet på lørdager.",
    quote: "BOC 4 var perfekt da jeg var ny på landevei. Vi holder rolig tempo, stopper for kaffe, og ingen sykler alene hjem.",
    after: "Road Captain viser hvordan man sykler i gruppe, og det er lov å spørre om alt.",
  },
];

const memberStories = (): Article[] =>
  MEMBER_STORIES.map((s) => {
    const who = m(s.personId, s.name, s.neutral);
    return {
      id: `b-a-${s.slug}`,
      slug: s.slug,
      nodeId: s.nodeId,
      title: [who, text(s.title)],
      lead: [who, text(s.lead)],
      blocks: [para([text(s.before)]), { type: "quote", content: [text(s.quote)], attribution: [m(s.personId, s.name, "")], speakerPersonId: s.personId }, para([text(s.after)])],
      heroPhotoId: s.photoId,
      status: "published" as const,
      authorUserId: "bu-gunhild",
      createdAt: `${s.date}T08:30`,
      publishedAt: `${s.date}T09:00`,
      onHomepage: false,
      memberStory: true,
      aboutPersonId: s.personId,
      example: true,
    };
  });

const articles = (imported: ImportedNews): Article[] => [
  ...memberStories(),
  ...NEWS.filter((n) => !imported.replaced.has(n.id)).map((n) => ({
    id: n.id,
    slug: n.slug,
    nodeId: n.nodeId,
    title: [text(n.title)],
    lead: [text(n.lead)],
    blocks: n.blocks ?? n.body.map((p) => para([text(p)])),
    heroPhotoId: n.photo,
    status: "published" as const,
    authorUserId: n.author,
    createdAt: `${n.date}T08:30`,
    publishedAt: `${n.date}T09:00`,
    onHomepage: !!n.home,
  })),
  ...imported.articles,
];

export function bocSeed(ctx: SeedCtx): Db {
  const people_ = people(ctx);
  const users_ = users();
  const nodes_ = nodes(ctx);
  // The club's posts from baerumock.no, which replace the hand-written ones with the same title (boc-news.ts).
  const imported = importNews(people_, users_, NEWS, (id) => nodes_.find((n) => n.id === id)?.name ?? "Klubben");
  return {
    version: 1,
    seededOn: ctx.today,
    club: club(),
    themes: themeSeed(),
    nodes: nodes_,
    venues: venues(),
    people: people_,
    users: [...users_, ...imported.users],
    photos: [...photos(), ...imported.photos],
    articles: articles(imported),
    series: series(ctx),
    activities: activities(ctx),
    races: races(ctx),
    routes: routes(),
    privacyRequests: [],
    privacyContacts: [],
    externals: [],
    consentRequests: [],
    feedback: [],
    tasks: [],
    tripSignups: [],
    signups: [],
    signupResponses: [],
    // No example dugnads: a made-up one would read as a real call for help on the club's site. Made in admin under Dugnad.
    dugnads: [],
    audit: [],
  };
}
