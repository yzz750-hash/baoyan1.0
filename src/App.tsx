import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout/Layout';
import Home from '@/pages/Home';
import Universities from '@/pages/Universities';
import UniversityDetail from '@/pages/UniversityDetail';
import Timeline from '@/pages/Timeline';
import TodoDetail from '@/pages/TodoDetail';
import Assessment from '@/pages/Assessment';
import Documents from '@/pages/Documents';
import Interview from '@/pages/Interview';
import InfoFeed from '@/pages/InfoFeed';
import ProgramCompare from '@/pages/ProgramCompare';
import MajorGuide from '@/pages/MajorGuide';
import SuccessCases from '@/pages/SuccessCases';
import CaseDetail from '@/pages/CaseDetail';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/universities" element={<Universities />} />
        <Route path="/universities/:id" element={<UniversityDetail />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/timeline/:id" element={<TodoDetail />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/info-feed" element={<InfoFeed />} />
        <Route path="/program-compare" element={<ProgramCompare />} />
        <Route path="/major-guide" element={<MajorGuide />} />
        <Route path="/success-cases" element={<SuccessCases />} />
        <Route path="/success-cases/:id" element={<CaseDetail />} />
      </Route>
    </Routes>
  );
}
