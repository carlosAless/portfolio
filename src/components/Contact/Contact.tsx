import type { IconType } from "react-icons";
import { SiGithub } from "react-icons/si";
import { HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";
import { FaPhone } from "react-icons/fa";

type Contato = {
  nome: string;
  valor: string;
  href: string;
  Icone: IconType;
  externo?: boolean;
};

const contatos: Contato[] = [
  {
    nome: "Email",
    valor: "carloaless1512@gmail.com",
    href: "mailto:carloaless1512@gmail.com",
    Icone: HiOutlineMail,
  },
  {
    nome: "Telefone",
    valor: "(64) 99956-4635",
    href: "tel:+5564999564635",
    Icone: FaPhone,
  },
  {
    nome: "GitHub",
    valor: "@carlosAless",
    href: "https://github.com/carlosAless",
    Icone: SiGithub,
    externo: true,
  },
  {
    nome: "Localização",
    valor: "Jataí — GO",
    href: "https://maps.google.com/?q=Jataí,GO",
    Icone: HiOutlineLocationMarker,
    externo: true,
  },
];

export const Contact = () => {
  return (
    <section id="contato" className="w-full py-20 text-white">
      <div className="mx-auto max-w-4xl px-4">
        <h2 className="text-center text-3xl font-bold">
          &lt;<span className="text-blue-500">Contato</span>/&gt;
        </h2>
        <p className="mt-4 text-center text-sm text-slate-400 md:text-base">
          Vamos conversar? Estou aberto a freelas, colaborações e oportunidades.
        </p>

        <ul
          aria-label="Canais de contato"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {contatos.map(({ nome, valor, href, Icone, externo }) => (
            <li key={nome}>
              <a
                href={href}
                target={externo ? "_blank" : undefined}
                rel={externo ? "noopener noreferrer" : undefined}
                className="
                  flex
                  min-h-24
                  flex-col
                  items-center
                  justify-center
                  gap-2
                  p-5
                  text-center
                  transition-opacity
                  duration-200
                  hover:opacity-80
                  focus:outline-none
                  focus-visible:underline
                "
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center text-white">
                  <Icone size={21} aria-hidden />
                </div>

                <div className="w-full min-w-0">
                  <span className="block text-xs font-medium uppercase tracking-wider text-slate-500">
                    {nome}
                  </span>
                  <span className="mt-1 block break-words text-sm font-medium text-white/90">
                    {valor}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
