import { Claim } from "@chrishayuk/hause/components/forms/Claim";
import { Evidence } from "@chrishayuk/hause/components/forms/Evidence";
import { Refusal } from "@chrishayuk/hause/components/forms/Refusal";

const BOXES = [["Battery life", "Lasts around 40 hours on a charge."], ["Independent testing", "38.5 hours measured. Two units, in a lab, in March."], ["Recyclable materials", "We cannot back this up yet."]];

/** One answer, twice. Native radios, so it works before any JavaScript arrives. */
export function SameAnswer() {
  return <div className="same-answer">
    <fieldset><legend className="sr-only">Show the answer as</legend>
      <label><input type="radio" name="same-answer" id="as-boxes"/><span>Boxes</span></label>
      <label><input type="radio" name="same-answer" id="as-forms" defaultChecked/><span>HAUSE</span></label>
    </fieldset>
    <div className="same-stage">
      <div className="same-boxes">{BOXES.map(([title, body]) => <div key={title}><strong>{title}</strong><small>Info</small><p>{body}</p></div>)}</div>
      <div className="same-forms">
        <Claim text="Lasts around 40 hours on a charge." status="OPEN" />
        <Evidence items={[{ label: "38.5 hours measured", status: "SUPPORTED", detail: "Two units, in a lab, in March." }]} />
        <Refusal title="“Recyclable” is not backed up." lines={["claimed    recyclable materials", "evidence   none yet"]} principle="So it isn’t stated as fact." />
      </div>
    </div>
    <p className="home-note">The same facts about a made-up speaker, shown two ways. Press Boxes to compare.</p>
  </div>;
}
