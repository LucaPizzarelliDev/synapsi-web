import { Instrument_Sans, Newsreader, Onest, Spline_Sans_Mono } from "next/font/google";

// Condivisi fra i root layout (sito, portale, console) e la 404 globale.
// Portale e console: Onest fa titoli e testo. Sito: Newsreader per i titoli, Instrument Sans per il testo
const onest = Onest({ variable: "--font-onest", subsets: ["latin"] });
const spline = Spline_Sans_Mono({ variable: "--font-spline", subsets: ["latin"] });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], weight: ["400", "500"] });
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });

export const fontVariables = `${onest.variable} ${spline.variable}`;
export const siteFontVariables = `${newsreader.variable} ${instrument.variable} ${spline.variable}`;
