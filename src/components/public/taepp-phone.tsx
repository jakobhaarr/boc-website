import type { CSSProperties } from "react";
import {
  ArrowBigUp,
  ArrowDown,
  ArrowUp,
  ChevronsUpDown,
  Clock,
  Delete,
  Globe,
  Heart,
  House,
  Mic,
  ScanLine,
  Search,
  Smile,
  Star,
  Store,
  User,
  Users,
  Wallet,
  X,
} from "lucide-react";
import type { Club } from "@/lib/types";
import { ClubCrest } from "./crest";
import { MotionFigure } from "./motion-figure";

const KEYS = ["qwertyuiopå", "asdfghjkløæ", "zxcvbnm"];

/** What the visitor in the picture types: the start of the club's name, as people type it. «Bærum og omegn c». */
function typed(name: string) {
  const s = name.slice(0, 16);
  return [...(s.charAt(0) + s.slice(1).toLowerCase())];
}

/**
 * Steps 3 and 4 of Tæpp for laget, drawn as an iPhone with the Vipps app (ContributeWay.illustration): on the home
 * screen a tap on «Tæpp for laget», then «Finn din favoritt» slides up, the club's name is typed, and the club turns up
 * with its Vippsnummer and is tapped. Drawn in HTML and CSS after the site owner's screenshots of the app (December
 * 2026), so it is sharp at any size and needs no picture file. Anonymised: the contacts, names, pictures, the profile
 * picture and the personal cards of the screenshots are grey placeholders here. The club's own name, wordmark and
 * Vippsnummer come from the club record, so the picture follows the number set in admin. The motion is all CSS
 * (`.taepp` in globals.css); MotionFigure starts it when it is seen and lets the visitor pause it. The drawing is
 * hidden from screen readers, as the numbered steps beside it say the same in words; the caption says what it shows.
 */
export function TaeppPhone({ club }: { club: Club }) {
  const sub = [club.vippsNumber && `#${club.vippsNumber}`, club.name.toUpperCase()].filter(Boolean).join(" • ");
  return (
    <MotionFigure
      className="taepp w-full max-w-[16rem]"
      caption={
        <>
          <span className="sr-only">Animasjon av steg 3 og 4 i Vipps-appen: trykk på Tæpp for laget, søk etter {club.name} og velg klubben.</span>
          <span aria-hidden className="grid t-small text-ink-2">
            <span className="taepp-say taepp-say-1">
              <span className="font-medium text-club tnum">3</span> Trykk på Tæpp for laget
            </span>
            <span className="taepp-say taepp-say-2">
              <span className="font-medium text-club tnum">4</span> Søk og velg klubben
            </span>
          </span>
        </>
      }
    >
      <div className="taepp-phone" aria-hidden>
        <div className="taepp-screen">
          <div className="taepp-stage">
            <div className="taepp-status">
              <span>09:41</span>
              <span className="taepp-island" />
              <span className="taepp-bars">
                <i />
                <i />
                <i />
                <i />
                <b />
              </span>
            </div>

            <div className="taepp-home">
              <div className="taepp-top">
                <span className="taepp-vip">vip</span>
                <span className="taepp-me">
                  <User />
                </span>
              </div>
              <div className="taepp-card">
                <span className="taepp-line" style={{ width: "22%" }} />
                <span className="taepp-line taepp-line-strong" style={{ width: "68%" }} />
                <span className="taepp-line" style={{ width: "84%" }} />
                <span className="taepp-meter" />
              </div>
              <div className="taepp-tiles">
                <div className="taepp-tile taepp-tile-own">
                  <span className="taepp-badge">
                    <Store />
                  </span>
                  <span className="taepp-line taepp-line-on" style={{ width: "70%" }} />
                </div>
                <div className="taepp-tile taepp-tile-taepp">
                  <span className="taepp-heart">
                    <Heart />
                  </span>
                  <span className="taepp-tile-title">Tæpp for laget</span>
                  <span className="taepp-tile-sub">Ny funksjon i Vipps!</span>
                </div>
              </div>
              <div className="taepp-people">
                {[78, 62, 70, 56].map((w) => (
                  <div key={w} className="taepp-person">
                    <span className="taepp-face" />
                    <span className="taepp-name">
                      <span className="taepp-line taepp-line-strong" style={{ width: `${w}%` }} />
                      <span className="taepp-line" style={{ width: `${w - 18}%` }} />
                    </span>
                  </div>
                ))}
              </div>
              <div className="taepp-actions">
                <span>
                  <ArrowUp />
                  Send
                </span>
                <span>
                  <ArrowDown />
                  Be om
                </span>
                <span>
                  <ScanLine />
                  Skann
                </span>
              </div>
              <div className="taepp-tabs">
                <span className="taepp-tab-on">
                  <House />
                  Hjem
                </span>
                <span>
                  <Clock />
                  Betalinger
                </span>
                <span>
                  <Star />
                  Shopping
                </span>
                <span>
                  <Users />
                  Grupper
                </span>
                <span>
                  <Wallet />
                  Lommebok
                </span>
              </div>
            </div>

            <div className="taepp-dim" />

            <div className="taepp-sheet">
              <div className="taepp-head">
                <span className="taepp-round taepp-close">
                  <X />
                </span>
                Finn din favoritt
              </div>
              <div className="taepp-intro">
                <span className="taepp-art">
                  <span>
                    <Heart />
                  </span>
                </span>
                <span className="taepp-intro-title">Finn og velg din favorittorganisasjon</span>
                <span className="taepp-intro-text">
                  Hver gang du tæpper, får de ett lodd i trekningen. Vipps trekker flere organisasjoner hver måned som vinner en fin sum til å bruke på bra
                  greier.
                </span>
              </div>
              <div className="taepp-results">
                <div className="taepp-results-head">
                  <span>Bedrifter</span>
                  <span className="taepp-country">
                    Norge
                    <ChevronsUpDown />
                  </span>
                </div>
                <div className="taepp-row">
                  <span className="taepp-logo">
                    <ClubCrest letters={club.shortName} logo={club.logo} className="h-auto w-[78%]" />
                  </span>
                  <span className="taepp-row-text">
                    <span className="taepp-row-name">{club.name}</span>
                    <span className="taepp-row-sub">{sub}</span>
                  </span>
                </div>
              </div>
              <div className="taepp-search">
                <span className="taepp-field">
                  <Search />
                  <span className="taepp-query">
                    <span className="taepp-placeholder">Søk på navn eller nummer</span>
                    {typed(club.name).map((c, i) => (
                      <span key={i} className="taepp-char" style={{ "--i": i } as CSSProperties}>
                        {c === " " ? " " : c}
                      </span>
                    ))}
                    <span className="taepp-caret" />
                  </span>
                  <span className="taepp-clear">
                    <X />
                  </span>
                </span>
                <span className="taepp-round">
                  <X />
                </span>
              </div>
              <div className="taepp-keys">
                <div className="taepp-suggest">
                  <span />
                  <span />
                  <span />
                </div>
                {KEYS.slice(0, 2).map((row) => (
                  <div key={row} className="taepp-krow">
                    {[...row].map((k) => (
                      <span key={k} className="taepp-key">
                        {k}
                      </span>
                    ))}
                  </div>
                ))}
                <div className="taepp-krow">
                  <span className="taepp-key taepp-key-side">
                    <ArrowBigUp />
                  </span>
                  <span className="taepp-kmid">
                    {[...KEYS[2]].map((k) => (
                      <span key={k} className="taepp-key">
                        {k}
                      </span>
                    ))}
                  </span>
                  <span className="taepp-key taepp-key-side">
                    <Delete />
                  </span>
                </div>
                <div className="taepp-krow">
                  <span className="taepp-key taepp-key-mod">123</span>
                  <span className="taepp-key taepp-key-mod">
                    <Smile />
                  </span>
                  <span className="taepp-key" />
                  <span className="taepp-key taepp-go">
                    <Search />
                  </span>
                </div>
                <div className="taepp-kfoot">
                  <Globe />
                  <Mic />
                </div>
              </div>
            </div>

            <span className="taepp-tap taepp-tap-1" />
            <span className="taepp-tap taepp-tap-2" />
          </div>
        </div>
      </div>
    </MotionFigure>
  );
}
