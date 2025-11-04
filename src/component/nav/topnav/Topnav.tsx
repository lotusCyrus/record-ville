import React, {useState} from 'react';
import './topnav.css';
import '../../../assets/css/Responsive.css'

type NavItem={
    label:string;
    link:string;
};

 const NavItems: NavItem[] = [
    {label:'Quick-Record', link:'/'},
    {label:'Features',link:'/about'},
    {label:'Pricing',link:'/contact'},
];                                   

const Topnav:React.FC = () => {
const [open, setOpen]= useState(false);

  return (
    <nav className={`navbar ${open ? 'navbar-active': ''}`}>
    <div className={`logo ${open ? 'active': ''}`}>Record Ville Logo </div>
    <ul className={`nav-links ${open ? 'active': ''}`}>
      {NavItems.map((item)=>(
        <li key={item.label}> 
        <a href={item.link}>{item.label}</a>
        </li>
        
      ))}
    </ul>

    <div className={`auth-section ${open ? 'active': ''}`}>
      <button className='login-btn'>Log in</button> <button className='signup-btn'>Sign up</button>
    </div>

    <div className="hamburger" onClick={() => setOpen(!open)}>
        
        <div className='hamburger-line'></div>
        <div className='hamburger-line'></div>
        <div className='hamburger-line'></div>
      </div>
    </nav>
  )
}

export default Topnav
