import {
  ArrowRight,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  ShieldCheck,
  Sprout,
  Users,
  X,
} from "lucide-react";
import ActionCard from "./components/action-card";
import Field from "./components/field";
import Mini from "./components/mini";
import { useState } from "react";

const navItems = [
  ["Accueil", "#accueil"],
  ["Notre mission", "#mission"],
  ["Nos actions", "#actions"],
  ["VBG", "#vbg"],
  ["Contact", "#contact"],
];

const HomePage = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#f8faf6] text-[#17352c]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#12372d]/95 text-white backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a
            href="#accueil"
            className="flex items-center gap-3 font-bold tracking-tight"
          >
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#c7e56d] text-[#12372d]">
              <Leaf size={22} />
            </span>
            <span>
              ONG <span className="text-[#c7e56d]">Horizon</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium text-white/80 transition hover:text-[#c7e56d]"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden rounded-full bg-[#c7e56d] px-5 py-2.5 text-sm font-bold text-[#12372d] transition hover:bg-white md:block"
          >
            Nous soutenir
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden"
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <nav className="border-t border-white/10 px-5 py-5 md:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="text-white/90"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        <section
          id="accueil"
          className="hero-grid relative overflow-hidden bg-[#12372d] pt-32 text-white"
        >
          <div className="absolute -right-32 -top-24 h-96 w-96 rounded-full bg-[#c7e56d]/20 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-32">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-[#dff4a4]">
                <span className="h-2 w-2 rounded-full bg-[#c7e56d]" />
                Une ONG au service des communautés
              </div>
              <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                Agir aujourd'hui,
                <span className="block text-[#c7e56d]">construire demain.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
                Nous accompagnons les communautés à travers des actions
                concrètes, notamment dans la production, tout en renforçant la
                prévention et la lutte contre les violences basées sur le genre.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#actions"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c7e56d] px-6 py-3.5 font-bold text-[#12372d] transition hover:scale-[1.02]"
                >
                  Découvrir nos actions <ArrowRight size={18} />
                </a>
                <a
                  href="#mission"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 font-semibold transition hover:bg-white/10"
                >
                  Notre mission
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="aspect-square overflow-hidden rounded-[3rem] border border-white/10 bg-linear-to-br from-[#2f6d53] to-[#0d2b23] shadow-2xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_30%,rgba(199,229,109,.3),transparent_35%)]" />
                <div className="relative flex h-full flex-col justify-end p-8 sm:p-10">
                  <div className="mb-auto text-[8rem] leading-none opacity-90 sm:text-[11rem]">
                    🌱
                  </div>
                  <div className="float-card rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur">
                    <div className="flex items-center gap-4">
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#c7e56d] text-[#12372d]">
                        <HeartHandshake />
                      </div>
                      <div>
                        <p className="font-bold">Impact local</p>
                        <p className="text-sm text-white/60">
                          Des initiatives pensées avec les communautés.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-5 hidden rounded-2xl bg-white p-4 text-[#17352c] shadow-xl sm:block">
                <p className="text-xs font-semibold text-[#67856f]">
                  NOTRE APPROCHE
                </p>
                <p className="mt-1 font-black">Écouter • Agir • Mesurer</p>
              </div>
            </div>
          </div>
        </section>

        <section id="mission" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[.2em] text-[#719338]">
                Notre mission
              </p>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                Des actions utiles, proches du terrain.
              </h2>
            </div>
            <div>
              <p className="text-lg leading-8 text-slate-600">
                L'ONG agit au plus près des réalités locales. Le document de
                référence présente notamment une intervention dans la production
                et dans la lutte contre les violences basées sur le genre (VBG).
              </p>
            </div>
          </div>
        </section>

        <section id="actions" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-black uppercase tracking-[.2em] text-[#719338]">
                Nos domaines d'action
              </p>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                Deux priorités, un même objectif : l'impact.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <ActionCard
                icon={<Sprout />}
                number="01"
                title="Production"
                text="Soutenir les dynamiques de production et les initiatives qui contribuent à renforcer les moyens d'existence des communautés."
              />
              <ActionCard
                icon={<ShieldCheck />}
                number="02"
                title="Violences basées sur le genre"
                text="Contribuer à la prévention, à la sensibilisation et à la mobilisation autour de la lutte contre les violences basées sur le genre."
              />
            </div>
          </div>
        </section>

        <section id="vbg" className="bg-[#eaf3dc] py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
            <div className="rounded-[2.5rem] bg-[#12372d] p-8 text-white sm:p-12">
              <div className="mb-10 grid h-14 w-14 place-items-center rounded-2xl bg-[#c7e56d] text-[#12372d]">
                <ShieldCheck />
              </div>
              <p className="text-sm font-black uppercase tracking-[.2em] text-[#c7e56d]">
                VBG
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">
                Prévenir. Sensibiliser. Protéger.
              </h2>
              <p className="mt-6 leading-8 text-white/65">
                Notre présence sur cet enjeu vise à favoriser une meilleure
                compréhension des violences basées sur le genre et à encourager
                des communautés plus sûres et plus inclusives.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 font-bold text-[#c7e56d]"
              >
                Échanger avec nous <ArrowRight size={18} />
              </a>
            </div>

            <div>
              <p className="text-sm font-black uppercase tracking-[.2em] text-[#719338]">
                Notre engagement
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">
                Mettre les personnes au centre.
              </h2>
              <div className="mt-8 space-y-5">
                <Mini
                  icon={<Users />}
                  title="Approche communautaire"
                  text="Construire les actions avec les personnes concernées."
                />
                <Mini
                  icon={<HeartHandshake />}
                  title="Collaboration"
                  text="Créer des ponts entre acteurs et initiatives locales."
                />
                <Mini
                  icon={<ShieldCheck />}
                  title="Dignité"
                  text="Promouvoir des environnements respectueux et protecteurs."
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-5xl px-5 text-center">
            <Quote className="mx-auto text-[#9eb85d]" size={42} />
            <p className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              « Le changement commence lorsque les communautés deviennent
              actrices de leur propre avenir. »
            </p>
          </div>
        </section>

        <section id="contact" className="bg-[#12372d] py-24 text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-sm font-black uppercase tracking-[.2em] text-[#c7e56d]">
                Contact
              </p>
              <h2 className="mt-3 text-4xl font-black sm:text-5xl">
                Construisons quelque chose d'utile.
              </h2>
              <p className="mt-6 max-w-xl leading-8 text-white/60">
                Vous souhaitez collaborer, soutenir une initiative ou en savoir
                plus sur nos actions ? Écrivez-nous.
              </p>
              <div className="mt-8 space-y-4 text-white/80">
                <p className="flex items-center gap-3">
                  <MapPin size={19} className="text-[#c7e56d]" /> République
                  démocratique du Congo
                </p>
                <p className="flex items-center gap-3">
                  <Mail size={19} className="text-[#c7e56d]" />{" "}
                  contact@ong-horizon.org
                </p>
                <p className="flex items-center gap-3">
                  <Phone size={19} className="text-[#c7e56d]" /> +243 000 000
                  000
                </p>
              </div>
            </div>

            <form
              className="rounded-4xl bg-white p-6 text-[#17352c] shadow-2xl sm:p-8"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nom" placeholder="Votre nom" />
                <Field
                  label="Email"
                  placeholder="vous@exemple.com"
                  type="email"
                />
              </div>
              <div className="mt-5">
                <Field
                  label="Sujet"
                  placeholder="Comment pouvons-nous vous aider ?"
                />
              </div>
              <div className="mt-5">
                <label className="text-sm font-bold">Message</label>
                <textarea
                  rows={5}
                  placeholder="Votre message..."
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-[#8da84e] focus:ring-4 focus:ring-[#c7e56d]/25"
                />
              </div>
              <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#12372d] px-5 py-3.5 font-bold text-white transition hover:bg-[#1c4b3d]">
                Envoyer le message <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[#0c2922] py-7 text-white/50">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 text-sm sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} ONG Horizon. Tous droits réservés.</p>
          <p> Développé avec ❤️ par Alt Space.</p>
          <p>Production • VBG • Engagement communautaire</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
