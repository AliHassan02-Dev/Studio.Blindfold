import Link from 'next/link';
import './ProjectDetails.css';

const ProjectNotFound = () => (
  <div className="section section-project-not-found">
    <h1>Project Not Found</h1>
    <Link href="/" className="project-nav-fallback">
      Return to Home
    </Link>
  </div>
);

export default ProjectNotFound;
