import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import SkillsMatrix from './components/SkillsMatrix.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import { useTheme } from './hooks.js';
import profileImage from './assets/logo anspriya.webp';

export default function App() {
  const [isDark, toggleTheme] = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [activeNav, setActiveNav] = useState('about');
  const [category, setCategory] = useState('all');
  const [activeSkill, setActiveSkill] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    let minimumLoadTimeElapsed = false;
    let pageLoaded = document.readyState === 'complete';

    const hideLoaderWhenReady = () => {
      if (minimumLoadTimeElapsed && pageLoaded) {
        setIsLoading(false);
      }
    };

    const handlePageLoad = () => {
      pageLoaded = true;
      hideLoaderWhenReady();
    };

    const minimumLoadTimer = window.setTimeout(() => {
      minimumLoadTimeElapsed = true;
      hideLoaderWhenReady();
    }, 800);

    window.addEventListener('load', handlePageLoad);
    hideLoaderWhenReady();

    return () => {
      window.clearTimeout(minimumLoadTimer);
      window.removeEventListener('load', handlePageLoad);
    };
  }, []);

  const navigate = (id) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {isLoading && (
        <div
          className="page-loader"
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="page-loader-content">
            <img className="page-loader-avatar" src={profileImage} alt="" />
            <span className="page-loader-spinner" aria-hidden="true" />
            <p>Loading...</p>
          </div>
        </div>
      )}
      <div className="min-h-screen overflow-x-hidden bg-light-background dark:bg-dark-background flex flex-col">
        <Header isDark={isDark} onToggleTheme={toggleTheme} activeNav={activeNav} onNavigate={navigate} />

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 sm:px-6 sm:py-10 flex flex-col gap-12 md:gap-16">
          <About />
          <Projects
            category={category}
            onCategoryChange={setCategory}
            activeSkill={activeSkill}
            onClearSkill={() => setActiveSkill(null)}
            onOpenProject={setSelectedProject}
          />
          <SkillsMatrix activeSkill={activeSkill} onSkillChange={setActiveSkill} />
          <Contact />
        </main>

        <Footer />
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
