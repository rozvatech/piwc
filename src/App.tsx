import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ContactPage from './pages/ContactPage'
import SermonsPage from './pages/SermonsPage'
import NewsPage from './pages/NewsPage'
import HomeCellPage from './pages/HomeCellPage'
import ChildrenMinistryPage from './pages/ChildrenMinistryPage'
import YouthMinistryPage from './pages/YouthMinistryPage'
import WomenMinistryPage from './pages/WomenMinistryPage'
import MenMinistryPage from './pages/MenMinistryPage'
import EvangelismMinistryPage from './pages/EvangelismMinistryPage'
import DepartmentsPage from './pages/DepartmentsPage'
import EvolutionPage from './pages/EvolutionPage'
import MissionVisionPage from './pages/MissionVisionPage'
import OurTargetPage from './pages/OurTargetPage'
import MinistersPage from './pages/MinistersPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/sermons" element={<SermonsPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/home-cell" element={<HomeCellPage />} />
        <Route path="/children-ministry" element={<ChildrenMinistryPage />} />
        <Route path="/youth-ministry" element={<YouthMinistryPage />} />
        <Route path="/women-ministry" element={<WomenMinistryPage />} />
        <Route path="/men-ministry" element={<MenMinistryPage />} />
        <Route path="/evangelism-ministry" element={<EvangelismMinistryPage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/evolution" element={<EvolutionPage />} />
        <Route path="/mission-vision" element={<MissionVisionPage />} />
        <Route path="/our-target" element={<OurTargetPage />} />
        <Route path="/ministers" element={<MinistersPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
