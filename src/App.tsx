import React from 'react';
import './assets/css/App.css';
import './assets/css/Responsive.css'
import liveImage from './assets/img/live-img.png';
import timeImage from './assets/img/time.png';
import videoIcon1 from './assets/img/video-icon.webp';
import storage from './assets/img/storage.webp';
import pluginImage from './assets/img/plugin.webp';
import Topnav from './component/nav/topnav/Topnav.tsx';
import Footer from './component/nav/footer/Footer.tsx';


const App: React.FC = () => {
  return (
    <div className="App">
      <Topnav/>

     <div className='container-flex banner-div'> 
       <div className='container-child1'>     
        <img src={liveImage}  alt="live-image illustration"  />
        <h1>Screen Recording solution<br/> for all your live session needs </h1>
       </div>

      <div className='container-child2'>
        <div className='record-card'>
          <button className='record-btn'>Begin Record</button>
          <p>100% Free</p>
        </div>
      </div>
      </div> 

      <div className="container-stack easy-to-use">
         <h1 className='center'>Easy to Use</h1>
         <p className='center'>Onscreen Video Capture</p>
         <div className='container-flex'>
                <div className='container-child'>
                  <img src={timeImage} width={250} height={250} alt="" />
                   <h3>Record as long as you would</h3>
                   <p>No annoying time limits! Record as long as you need — your content, your terms.</p>

                </div>
                <div className='container-child'>
                  <img src={videoIcon1} width={250} height={250} alt="" />
                   <h3>Sync record with camera</h3>
                   <p>Combine screen recording with webcam footage for <br/> better engagement. Great for demos, reactions, or online classes.</p>

                </div>
                <div className='container-child'><img src={storage} width={290} height={230} alt="" /> 
                 <h3>Ease storage</h3>
                 <span>Save recordings automatically and efficiently. Choose between local or cloud <br/> storage and keep your content organized.</span>
                </div>
                
         </div>
          
      </div>
      <div className='container-flex plugin-session'>
          <div className='container-child'> 
                     <img src={pluginImage} width={400} alt="live-image illustration"  />

          </div> 
          <div className='container-child plugin-div'>
            <h2>Integrate with your web browser</h2>
            <p>We've built tools and plugins for some 
              of the most popular browsers. To bring 
              more digital efficiency to the workflow of your sessions, use our plugin</p>
              <button className='integrate-btn'>Integrate</button>
          </div>
            
      </div>
      <div className='container-flex newsletter-div'>
          <div className='newsletter-texts'>
            <h1>Get Updates</h1>
            <p>Sign up for our mailing list to receive news and 
              updates about record ville products and services.
               You can unsubscribe at any time.</p>
          </div>
          <div className='newsletter-form'> 
             <input className='newsletter-input'  type="text" placeholder='Enter Your Email' /><input className='btn newsletter-button' type="button" value="subscribe" />
          </div>
      </div> 
            <Footer/>

    </div>
  );
}

export default App;