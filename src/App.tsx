/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LogoIntroProvider } from './components/Preloader/LogoIntro';
import { ImageToContentProvider } from './animations/imageToContent';
import { ProgressiveBlurProvider } from './components/Transitions/ProgressiveBlurLayer';
import { AppLayout } from './components/Layout/AppLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import OccupationalTherapy from './pages/OccupationalTherapy';
import SpeechTherapy from './pages/SpeechTherapy';
import BehaviouralTherapy from './pages/BehaviouralTherapy';
import Gallery from './pages/Gallery';
import Resources from './pages/Resources';
import ResourceDetail from './pages/ResourceDetail';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <LogoIntroProvider>
        <ProgressiveBlurProvider>
          <ImageToContentProvider>
            <AppLayout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route
                  path="/services/occupational-therapy"
                  element={<OccupationalTherapy />}
                />
                <Route
                  path="/services/speech-therapy"
                  element={<SpeechTherapy />}
                />
                <Route
                  path="/services/behavioural-therapy"
                  element={<BehaviouralTherapy />}
                />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/resources/:slug" element={<ResourceDetail />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AppLayout>
          </ImageToContentProvider>
        </ProgressiveBlurProvider>
      </LogoIntroProvider>
    </BrowserRouter>
  );
}
