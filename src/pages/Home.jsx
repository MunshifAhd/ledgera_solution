import Hero from '../components/Hero/Hero';
import Services from '../components/Services/Services';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Testimonials from '../components/Testimonials/Testimonials';
import Logos from '../components/Logos/Logos';

const Home = () => {
  return (
    <>
      <Hero />
      
      {/* <Services /> */}
      <WhyChooseUs />
      <Logos />
      <Testimonials />
    </>
  );
};

export default Home;

