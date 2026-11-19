import MainVisual from "./components/MainVisual";
import Proposal from "./components/Proposal";
import Publishing from "./components/Publishing";
import Project from "./components/Project";
import Contact from "./components/Contact";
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