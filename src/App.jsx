// Component goc - to chuc cac section landing page
import {
  Navbar,
  Hero,
  Vision,
  Projects,
  Partners,
  Team,
  CallToAction,
  Footer,
} from './components';

const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Vision />
        <Projects />
        <Partners />
        <Team />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
};

export default App;
