// import React from 'react';
// import PropTypes from 'prop-types'


// export default function Navbar(props) {
//   return (
    
//   <nav className="navbar navbar-expand-lg navbar-light bg-light">
//   <a className="navbar-brand" href="/">{props.title}</a>
//   <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//     <span className="navbar-toggler-icon"></span>
//   </button>

//   <div className="collapse navbar-collapse" id="navbarSupportedContent">
//     <ul className="navbar-nav mr-auto">
//       <li className="nav-item active">
//         <a className="nav-link" href="/">Home <span className="sr-only">(current)</span></a>
//       </li>
//       <li className="nav-item">
//         <a className="nav-link" href="/">Link</a>
//       </li>
//       <li className="nav-item dropdown">
//         <a className="nav-link dropdown-toggle" href="/" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
//          {props.Drpdown}
//         </a>
//         <div className="dropdown-menu" aria-labelledby="navbarDropdown">
//           <a className="dropdown-item" href="/">Xyz</a>
//           <a className="dropdown-item" href="/">Another action</a>
//           <div className="dropdown-divider"></div>
//           <a className="dropdown-item" href="/">Something else here</a>
//         </div>
//       </li>
//       <li className="nav-item">
//         <a className="nav-link disabled" href="/" tabindex="-1" aria-disabled="true">Disabled</a>
//       </li>
//     </ul>
//     <form className="form-inline my-2 my-lg-0">
//       <input className="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search"/>
//       <button className="btn btn-outline-success my-2 my-sm-0" type="submit">Search</button>
//     </form>
//   </div>
// </nav>

//   )
// }
// Navbar.propTypes={title:PropTypes.string.isRequired,Drpdown:PropTypes.string}
// Navbar.defaultProps={title:'Set',Drpdown:'How are you'};

import React from 'react';
import PropTypes from 'prop-types';

export default function Navbar(props) {
 // console.log("Navbar Props:", props);
  return (
    <nav className={`navbar navbar-expand-lg app-navbar ${props.mode === 'dark' ? 'app-navbar--dark' : ''}`}>
      <a className="navbar-brand" href="/">{props.title}</a>
      <button 
        className="navbar-toggler" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navbarSupportedContent" 
        aria-controls="navbarSupportedContent" 
        aria-expanded="false" 
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav me-auto">
          <li className="nav-item active">
            <a className="nav-link" href="/">Home <span className="sr-only">(current)</span></a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#students">Students</a>
          </li>
          <li className="nav-item dropdown">
            <a className="nav-link dropdown-toggle" href="/" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              {props.Drpdown}
            </a>
            <div className="dropdown-menu">
              <a className="dropdown-item" href="/">Xyz</a>
              <a className="dropdown-item" href="/">Another action</a>
              <div className="dropdown-divider"></div>
              <a className="dropdown-item" href="/">Something else here</a>
            </div>
          </li>
          <li className="nav-item">
            <a className="nav-link disabled" href="/" tabIndex="-1" aria-disabled="true">Disabled</a>
          </li>
        </ul>
        {/* <form className="form-inline my-2 my-lg-0">
          <input className="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search"/>
          <button className="btn btn-outline-success my-2 my-sm-0" type="submit">Search</button>
        </form>
      */}
      <div className="form-check form-switch theme-switch">
        <input
          className="form-check-input"
          onChange={props.toggleMode}
          checked={props.mode === 'dark'}
          type="checkbox"
          id="flexSwitchCheckDefault"
        />
        <label className="form-check-label" htmlFor="flexSwitchCheckDefault">Dark Mode</label>
      </div>
      </div>
    </nav>
   
  
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  Drpdown: PropTypes.string.isRequired
};

Navbar.defaultProps = {
  title: 'Set',  // Default Navbar title
  Drpdown: 'How are you'  // Default Dropdown text
};

