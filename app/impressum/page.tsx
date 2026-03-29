import { SubPageWrapper } from "@/components/layout/SubPageWrapper";

export default function LegalNotice() {
  return (
    <SubPageWrapper>
      <div className="bg-surface p-6 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-6">Impressum</h1>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Anbieter</h2>

        <p className="mb-4">
          Max Mustermann
          <br />
          Musterstraße 1<br />
          80999 München
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Kontakt</h2>

        <p className="mb-4">
          Telefon: 089/1234567-8
          <br />
          Telefax: 089/1234567-9
          <br />
          E-Mail:{" "}
          <a
            href="mailto:mail@mustermann.de"
            className="text-blue-600 hover:underline"
          >
            mail@mustermann.de
          </a>
          <br />
          Website:{" "}
          <a
            href="https://www.mustermann.de"
            className="text-blue-600 hover:underline"
          >
            www.mustermann.de
          </a>
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Redaktionell Verantwortlicher
        </h2>

        <p>
          Verantwortlich nach § 55 Abs. 2 RStV
          <br />
          Moritz Schreiberling
          <br />
          Musterstraße 2<br />
          80999 München
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Bildquellen / Illustrationen
        </h2>

        <ul className="list-disc list-inside mb-4 text-sm">
          <li>
            Cartoon-Illustrationen von Freepik –{" "}
            <a
              href="https://www.freepik.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              www.freepik.com
            </a>
          </li>
          <li>Logo: selbst erstellt</li>
        </ul>

        <small className="text-sm italic">
          Quelle:{" "}
          <a
            className="text-blue-600 hover:underline break-all"
            href="https://www.sqr-law.de/muster-impressum"
          >
            https://www.sqr-law.de/muster-impressum
          </a>
        </small>
      </div>
    </SubPageWrapper>
  );
}
