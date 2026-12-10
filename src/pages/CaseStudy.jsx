import CaseStudyTemplate from '../components/case-study/CaseStudyTemplate';
import { caseStudies } from '../data/caseStudies';

// Routes pass a key rather than the study itself, so the case-study text
// loads with this page instead of in the main bundle.
export default function CaseStudy({ studyKey }) { return <CaseStudyTemplate study={caseStudies[studyKey]} />; }
