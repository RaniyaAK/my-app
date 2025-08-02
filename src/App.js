import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import FirstSection from './components/FirstSection';
import SecondSection from './components/SecondSection';
import ThirdSection from './components/ThirdSection';

function App() {
  return (
      <>
         <Header/>
         <main>
           <FirstSection/>
           <SecondSection/>
           <ThirdSection/>
           


           
           <section id='section'>
            <div className='ut-enim section container'>
              <div className='ut-enim-content'>

             
                <h2>Ut enim ad minima veniam, quis nostrum exerci ullam.</h2>
                <ul className='points'>
                  <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet</li>
                  <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet</li>
                  <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet</li>
                  <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet</li>
                </ul>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus</p>
              </div>
              {/* <div className='cards'> */}
                <div className='card-1'>

                </div>
                <div className='card-2'>

                </div>

              {/* </div> */}
              {/* <div className='cards'> */}
                <div className='card-3'>

                </div>
                <div className='card-4'>

                </div>


              {/* </div> */}


            </div>
            

           </section>
         </main>
         <footer>
           <div className='container'>
            

           </div>

         </footer>
      </>
  );
}
export default App;




