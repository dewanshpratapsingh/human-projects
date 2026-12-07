import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import Mission from './components/Mission/Mission.jsx';
import Pillars from './components/Pillars/Pillars.jsx';
import Impact from './components/Impact/Impact.jsx';
import Approach from './components/Approach/Approach.jsx';
import CallToAction from './components/CallToAction/CallToAction.jsx';
import Footer from './components/Footer/Footer.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Pillars />
        <Impact />
        <Approach />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
