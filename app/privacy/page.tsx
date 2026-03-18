import { SubPageWrapper } from "@/components/layout/SubPageWrapper";

export default function PrivacyPolicy() {
  return (
    <SubPageWrapper>
      <div className="bg-surface p-6 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-6">Datenschutzerklärung</h1>
        <h2 className="text-2xl font-bold mb-6">
          I. Informationen über die Verarbeitung Ihrer Daten gemäß Art. 13
          DS-GVO
        </h2>

        <h3 className="text-xl font-semibold mt-8 mb-4">
          1. Verantwortlicher und Datenschutzbeauftragter
        </h3>

        <p className="mb-2">Verantwortlich für diese Website ist:</p>
        <p className="mb-4">
          [Name, Postadresse, E-Mail-Adresse des Verantwortlichen]
        </p>

        <p className="mb-2">
          Den Datenschutzbeauftragten erreichen Sie per E-Mail unter:
        </p>
        <p className="mb-4">[E-Mail-Adresse des Datenschutzbeauftragten]</p>

        <p className="mb-2">oder über die Adresse:</p>
        <p className="mb-4">
          [ggf. auch die Postadresse des Datenschutzbeauftragten]
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-4">
          2. Daten, die für die Bereitstellung der Website und die Erstellung
          der Protokolldateien verarbeitet werden
        </h3>

        <h4 className="text-lg font-semibold mt-6 mb-2">
          a. Welche Daten werden für welchen Zweck verarbeitet?
        </h4>

        <p className="mb-4">
          Bei jedem Zugriff auf Inhalte der Website werden vorübergehend Daten
          gespeichert, die möglicherweise eine Identifizierung zulassen. Die
          folgenden Daten werden hierbei erhoben:
        </p>

        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>Datum und Uhrzeit des Zugriffs</li>
          <li>IP-Adresse</li>
          <li>Hostname des zugreifenden Rechners</li>
          <li>Website, von der aus die Website aufgerufen wurde</li>
          <li>Websites, die über die Website aufgerufen werden</li>
          <li>Besuchte Seite auf unserer Website</li>
          <li>Meldung, ob der Abruf erfolgreich war</li>
          <li>Übertragene Datenmenge</li>
          <li>Informationen über den Browsertyp und die verwendete Version</li>
          <li>Betriebssystem</li>
        </ul>

        <p className="mb-4">
          Die vorübergehende Speicherung der Daten ist für den Ablauf eines
          Websitebesuchs erforderlich, um eine Auslieferung der Website zu
          ermöglichen. Eine weitere Speicherung in Protokolldateien erfolgt, um
          die Funktionsfähigkeit der Website und die Sicherheit der
          informationstechnischen Systeme sicherzustellen. In diesen Zwecken
          liegt auch unser berechtigtes Interesse an der Datenverarbeitung.
        </p>

        <h4 className="text-lg font-semibold mt-6 mb-2">
          b. Auf welcher Rechtsgrundlage werden diese Daten verarbeitet?
        </h4>

        <p className="mb-4">
          Die Daten werden auf der Grundlage des Art. 6 Abs. 1 Buchstabe f
          DS-GVO verarbeitet.
        </p>

        <h4 className="text-lg font-semibold mt-6 mb-2">
          c. Gibt es neben dem Verantwortlichen weitere Empfänger der
          personenbezogenen Daten?
        </h4>

        <p className="mb-4">
          Die Website wird bei [Name, Postadresse, E-Mail-Adresse des Hosters]
          gehostet. Der Hoster empfängt die oben genannten Daten als
          Auftragsverarbeiter.
        </p>

        <h4 className="text-lg font-semibold mt-6 mb-2">
          d. Wie lange werden die Daten gespeichert?
        </h4>

        <p className="mb-4">
          Die Daten werden gelöscht, sobald sie für die Erreichung des Zwecks
          ihrer Erhebung nicht mehr erforderlich sind. Bei der Bereitstellung
          der Website ist dies der Fall, wenn die jeweilige Sitzung beendet ist.
        </p>

        <p className="mb-4">
          Die Protokolldateien werden […, maximal bis zu 24 Stunden] direkt und
          ausschließlich für Administratoren zugänglich aufbewahrt. Danach sind
          sie nur noch indirekt über die Rekonstruktion von Sicherungsbändern
          verfügbar und werden nach […, maximal vier Wochen] endgültig gelöscht.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-4">
          3. Betroffenenrechte
        </h3>

        <h4 className="text-lg font-semibold mt-6 mb-2">
          a. Recht auf Auskunft
        </h4>
        <p className="mb-4">
          Sie können Auskunft nach Art. 15 DS-GVO über Ihre personenbezogenen
          Daten verlangen, die wir verarbeiten.
        </p>

        <h4 className="text-lg font-semibold mt-6 mb-2">
          b. Recht auf Widerspruch
        </h4>
        <p className="mb-4">
          Sie haben ein Recht auf Widerspruch aus besonderen Gründen (siehe
          unter Punkt II).
        </p>

        <h4 className="text-lg font-semibold mt-6 mb-2">
          c. Recht auf Berichtigung
        </h4>
        <p className="mb-4">
          Sollten die Sie betreffenden Angaben nicht (mehr) zutreffend sein,
          können Sie nach Art. 16 DS-GVO eine Berichtigung verlangen. Sollten
          Ihre Daten unvollständig sein, können Sie eine Vervollständigung
          verlangen.
        </p>

        <h4 className="text-lg font-semibold mt-6 mb-2">
          d. Recht auf Löschung
        </h4>
        <p className="mb-4">
          Sie können nach Art. 17 DS-GVO die Löschung Ihrer personenbezogenen
          Daten verlangen.
        </p>

        <h4 className="text-lg font-semibold mt-6 mb-2">
          e. Recht auf Einschränkung der Verarbeitung
        </h4>
        <p className="mb-4">
          Sie haben nach Art. 18 DS-GVO das Recht, eine Einschränkung der
          Verarbeitung Ihrer personenbezogenen Daten zu verlangen.
        </p>

        <h4 className="text-lg font-semibold mt-6 mb-2">
          f. Recht auf Beschwerde
        </h4>
        <p className="mb-4">
          Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer
          personenbezogenen Daten gegen Datenschutzrecht verstößt, haben Sie
          nach Art. 77 Abs. 1 DS-GVO das Recht, sich bei einer
          Datenschutzaufsichtsbehörde eigener Wahl zu beschweren.
        </p>

        <p className="mb-2">
          Hierzu gehört auch die zuständige Datenschutzaufsichtsbehörde:
        </p>

        <p className="mb-4">
          Landesbeauftragte für Datenschutz und Informationsfreiheit
          Nordrhein-Westfalen
          <br />
          <a
            href="https://www.ldi.nrw.de/kontakt/ihre-beschwerde"
            className="text-blue-600 hover:underline break-all"
            target="_blank"
          >
            https://www.ldi.nrw.de/kontakt/ihre-beschwerde
          </a>
        </p>

        <h4 className="text-lg font-semibold mt-6 mb-2">
          g. Recht auf Datenübertragbarkeit
        </h4>
        <p className="mb-4">
          Für den Fall, dass die Voraussetzungen des Art. 20 Abs. 1 DS-GVO
          vorliegen, steht Ihnen das Recht zu, sich Daten, die wir auf Grundlage
          Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert
          verarbeiten, an sich oder an Dritte aushändigen zu lassen.
        </p>

        <p className="mb-4">
          Die Erfassung der Daten zur Bereitstellung der Website und die
          Speicherung der Protokolldateien sind für den Betrieb der
          Internetseite zwingend erforderlich. Sie beruhen daher nicht auf einer
          Einwilligung nach Art. 6 Abs. 1 Buchstabe a DS-GVO oder auf einem
          Vertrag nach Art. 6 Abs. 1 Buchstabe b DS-GVO, sondern sind nach Art.
          6 Abs. 1 Buchstabe f DS-GVO gerechtfertigt. Die Voraussetzungen des
          Art. 20 Abs. 1 DS-GVO sind demnach insoweit nicht erfüllt.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-6">
          II. Recht auf Widerspruch gemäß Art. 21 Abs. 1 DS-GVO
        </h2>

        <p className="mb-4">
          Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen
          Situation ergeben, jederzeit gegen die Verarbeitung Ihrer
          personenbezogenen Daten, die aufgrund von Art. 6 Abs. 1 Buchstabe f
          DS-GVO erfolgt, Widerspruch einzulegen.
        </p>

        <p className="mb-4">
          Der Verantwortliche verarbeitet die personenbezogenen Daten dann nicht
          mehr, es sei denn, er kann zwingende schutzwürdige Gründe für die
          Verarbeitung nachweisen, die die Interessen, Rechte und Freiheiten der
          betroffenen Person überwiegen, oder die Verarbeitung dient der
          Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
        </p>

        <p className="mb-4">
          Die Erfassung der Daten zur Bereitstellung der Website und die
          Speicherung der Protokolldateien sind für den Betrieb der
          Internetseite zwingend erforderlich.
        </p>

        <small className="text-sm italic">
          Quelle:
          <a
            className="text-blue-600 hover:underline break-all"
            href="https://www.ldi.nrw.de/datenschutz/medien-und-technik/websites-muster-fuer-datenschutzhinweise"
          >
            https://www.ldi.nrw.de/datenschutz/medien-und-technik/websites-muster-fuer-datenschutzhinweise
          </a>
        </small>
      </div>
    </SubPageWrapper>
  );
}
