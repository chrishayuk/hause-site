import { ModePage } from "@/components/ModePage";
import { roomMetadata } from "@/rooms/RoomParts";
import { StatementStudy } from "@/studies/StatementStudies";

export const metadata = roomMetadata("statement");

export default function StatementsPage() {
  return <ModePage mode="statement" demos={[
    { form: "Statement", title: "Forms you read.", text: "Words on a page, given the right shape. This one lets a single sentence stand alone.", show: <StatementStudy name="Statement" /> },
    { form: "Claim", title: "Say how sure you are.", text: "The sentence never changes. The mark beside it changes when the evidence does. This test is made up.", show: <StatementStudy name="Claim" /> },
    { form: "Refusal", title: "Say no properly.", text: "Ask this made-up archive for something it doesn’t have. It says so, and tells you what it does have.", show: <StatementStudy name="Refusal" /> },
  ]} />;
}
