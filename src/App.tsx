import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { LANGUAGES, PAGE_IDS, PAGE_PATHS } from "./data/routes";
import ChalkTeacher from "./pages/ChalkTeacher";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import type { PageId } from "./types/language";

const PAGES = { home: Home, projects: Projects, skills: Skills, about: About, contact: Contact, chalkTeacher: ChalkTeacher } satisfies Record<PageId, typeof Home>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {LANGUAGES.flatMap((language) => PAGE_IDS.map((page) => {
            const Page = PAGES[page];
            return <Route key={PAGE_PATHS[language][page]} path={PAGE_PATHS[language][page]} element={<Page />} />;
          }))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
