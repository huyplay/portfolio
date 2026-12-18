import { MotionConfig } from "framer-motion";
import WebGL from "three/addons/capabilities/WebGL.js";

import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";
import CanvasErrorBoundary from "./components/CanvasErrorBoundary";

const canRender3D = WebGL.isWebGL2Available() || WebGL.isWebGLAvailable();

const App = () => {
  return (
    <MotionConfig reducedMotion='user'>
      <div id='top' className='relative z-0 bg-primary'>
        <a className='skip-link' href='#main-content'>
          Skip to main content
        </a>
        <Navbar />
        <main id='main-content' tabIndex={-1}>
          <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
            <Hero canRender3D={canRender3D} />
          </div>
          <Works />
          <About />
          <Experience />
          <Tech canRender3D={canRender3D} />
          <Feedbacks />
          <div className='relative z-0'>
            <Contact canRender3D={canRender3D} />
            {canRender3D && (
              <CanvasErrorBoundary fallback={null}>
                <StarsCanvas />
              </CanvasErrorBoundary>
            )}
          </div>
        </main>
      </div>
    </MotionConfig>
  );
};

export default App;
