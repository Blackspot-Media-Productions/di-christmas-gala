import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import {
  BellIcon,
  BulbIcon,
  CheckIcon,
  ClocheIcon,
  Divider,
  GiftIcon,
  MicIcon,
  MusicIcon,
  SparkleIcon,
  TrophyIcon,
} from "@/components/icons";

type ProgrammeItem = {
  title: string;
  people?: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const AWARDS_PRESENTERS = "Jeff Madzingo, Dr Sibert Mandega, Dr Edwin Tsvere";

const programme: ProgrammeItem[] = [
  { title: "Guest Registration & Arrival", Icon: CheckIcon },
  { title: "Opening Prayer", people: "Michael Adeyemo", Icon: SparkleIcon },
  { title: "Housekeeping Announcements", Icon: BellIcon },
  { title: "Welcome Address", people: "Edgar Muzvidzwa", Icon: MicIcon },
  { title: "Keynote Address", people: "Dr Godfrey Tenesi", Icon: MicIcon },
  { title: "Raffle Part I", Icon: GiftIcon },
  { title: "Dinner", Icon: ClocheIcon },
  { title: "Awards Presentation Part I", people: AWARDS_PRESENTERS, Icon: TrophyIcon },
  { title: "Raffle Part II", Icon: GiftIcon },
  { title: "Awards Presentation Part II", people: AWARDS_PRESENTERS, Icon: TrophyIcon },
  { title: "2026 Wrapped Quiz", Icon: BulbIcon },
  { title: "Closing Remarks", people: "Admire Makarichi", Icon: MicIcon },
  { title: "Music, Dancing & Celebrations", Icon: MusicIcon },
];

export default function Home() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden">
      {/* Garlands, baubles and stars — cropped from the programme artwork */}
      <Image
        src="/deco-top-left.webp"
        alt=""
        width={800}
        height={1009}
        priority
        className="pointer-events-none absolute top-0 left-0 -z-10 w-[40vw] max-w-[460px] select-none sm:w-[34vw] lg:w-[26vw]"
      />
      <Image
        src="/deco-top-right.webp"
        alt=""
        width={800}
        height={923}
        priority
        className="pointer-events-none absolute top-0 right-0 -z-10 w-[42vw] max-w-[500px] select-none sm:w-[36vw] lg:w-[28vw]"
      />
      <Image
        src="/deco-bottom.webp"
        alt=""
        width={1800}
        height={574}
        className="pointer-events-none absolute bottom-0 left-0 -z-10 w-full select-none"
      />

      <div className="mx-auto w-full max-w-[720px] px-4 pt-[16vw] pb-[24vw] sm:px-8 sm:pt-[12vw] md:max-w-[680px] md:px-0 lg:max-w-[740px] lg:pt-[110px] lg:pb-[max(190px,15vw)]">
        {/* ── The arch ─────────────────────────────────────────── */}
        <div className="@container">
          <section
            aria-labelledby="gala-title"
            className="relative overflow-hidden rounded-t-full border-2 border-gold bg-arch bg-[url('/arch-pattern.webp')] bg-[length:100%_auto] bg-repeat-y bg-top shadow-[0_20px_60px_-20px_rgb(0_0_0/0.6)] md:border-[3px]"
            style={{ paddingTop: "max(60px, 8.5cqw)", paddingBottom: "max(30px, 5.5cqw)" }}
          >
            {/* inner hairline frame */}
            <div
              aria-hidden
              className="pointer-events-none absolute rounded-t-full border border-gold md:border-[1.5px]"
              style={{ inset: "max(7px, 1.6cqw)" }}
            />

            <header className="relative flex flex-col items-center px-[6cqw] text-center">
              <Image
                src="/logo.png"
                alt="Diaspora Insurance — Peace of Mind, Guaranteed!"
                width={666}
                height={212}
                priority
                className="h-auto w-[max(150px,30cqw)]"
              />

              <h1 id="gala-title" className="mt-[2.2cqw] font-display leading-none font-normal">
                <span className="title-shadow block text-[19.6cqw] leading-[0.9] text-white">
                  CHRISTMAS
                </span>
                <span className="mt-[0.5cqw] flex items-center justify-center gap-[2cqw]">
                  <span className="flex flex-col items-end font-sans font-bold tracking-[0.01em] whitespace-nowrap">
                    <span className="text-[max(11px,2.95cqw)] leading-tight text-champagne">
                      PROGRAMME 2026
                    </span>
                    <span
                      aria-hidden
                      className="my-[max(6px,1.3cqw)] h-px w-full bg-white/90"
                    />
                    <span className="text-[max(9.5px,2.55cqw)] leading-tight text-white">
                      SATURDAY 12 DECEMBER 2026
                    </span>
                  </span>
                  <span className="title-shadow -mt-[1cqw] block text-[19.6cqw] leading-[0.9] text-gold">
                    GALA
                  </span>
                </span>
              </h1>

              <p className="mt-[3.2cqw] max-w-[22ch] text-[max(15px,3.3cqw)] leading-snug font-bold text-champagne sm:max-w-none">
                Celebrating our Journey, our People and our Future
              </p>

              <Divider className="mt-[2.6cqw] h-auto w-[max(220px,53cqw)] text-sun" />
            </header>

            {/* ── Programme ──────────────────────────────────── */}
            <ol className="relative mt-[max(20px,3.6cqw)] flex flex-col gap-[max(16px,2.9cqw)] pr-[6cqw] pl-[max(22px,12cqw)]">
              {programme.map(({ title, people, Icon }, i) => (
                <li key={`${title}-${i}`} className="flex items-start gap-[max(12px,2.4cqw)]">
                  <span className="flex h-[max(24px,4.4cqw)] w-[max(22px,4cqw)] shrink-0 items-center justify-center text-sun">
                    <Icon className="size-[max(17px,2.9cqw)]" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-[max(18px,3.65cqw)] leading-[1.2] font-bold text-white">
                      {title}
                    </h2>
                    {people && (
                      <p className="mt-[0.5cqw] text-[max(14px,2.5cqw)] leading-snug tracking-[0.01em] text-champagne">
                        {people}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* ── Social media ─────────────────────────────────────── */}
        <aside className="mx-auto mt-5 w-full max-w-[540px] rounded-xl border-2 border-gold bg-pine-deep/95 px-4 py-3 text-center font-arimo sm:w-[82%] sm:py-4">
          <p className="text-[11px] font-bold tracking-[0.04em] text-champagne sm:text-[13px]">
            FOLLOW US ON SOCIAL MEDIA
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[15px] font-bold text-white sm:text-[18px]">
            <a
              href="https://www.instagram.com/diasporainsurance"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
            >
              <Image src="/instagram.png" alt="Instagram" width={84} height={84} className="size-6 rounded-md sm:size-7" />
              @diasporainsurance
            </a>
            <span aria-hidden className="hidden min-[400px]:inline">
              |
            </span>
            <a
              href="https://x.com/diasporacover"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
            >
              <Image src="/x.png" alt="X" width={84} height={84} className="size-6 sm:size-7" />
              @diasporacover
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
