import { ModePage } from "@/components/ModePage";
import { roomMetadata } from "@/rooms/RoomParts";
import { InstrumentStudy } from "@/studies/InstrumentStudies";

export const metadata = roomMetadata("instrument");

export default function InstrumentsPage() {
  return <ModePage mode="instrument" demos={[
    { form: "Comparison", title: "Forms you use.", text: "The reader presses, drags or types to find something out. Drag this one to put the pile in order.", show: <InstrumentStudy name="Comparison" /> },
    { form: "ExpertField", title: "Show what’s switched on.", text: "There are 36 parts here, and each subject uses six. Change the subject and see which ones light up.", show: <InstrumentStudy name="ExpertField" /> },
    { form: "Agreement", title: "Check that they match.", text: "Two sums should give the same answer. Break one, and the form tells you.", show: <InstrumentStudy name="Agreement" /> },
  ]} />;
}
