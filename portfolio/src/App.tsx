import MainVisual from "./section/MainVisual";
import Proposal from "./section/Proposal";
import Publishing from "./section/Publishing";
import Project from "./section/Project";
import Contact from "./section/Contact";
import { useSectionPaging } from "./hooks/useSectionPaging";

export default function App() {
    useSectionPaging(); // 휠 한 번에 섹션 하나씩 뚀잉 넘김

    return (
        <main>
            <MainVisual />
            <Proposal />
            <Publishing />
            <Project />
            <Contact />
        </main>
    );
}