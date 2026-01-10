// import React from "react";
// import ReactDOM from "react-dom/client"


// const heading = React.createElement("h1",{id: "heading"},"Hello world from React!");

//  const parent = React.createElement("div", {id:"parent"},[React.createElement("div", {id:"child"}, 
//     [React.createElement("h1",{} ,"I'm H1 Tag" ),React.createElement("h2",{} ,"I'm H2 Tag" )]),React.createElement("div", {id:"child2"}, 
//     [React.createElement("h1",{} ,"I'm H1 Tag" ),React.createElement("h2",{} ,"I'm H2 Tag" )])] )

// const root= ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);

import React from 'react';
import ReactDOM from "react-dom/client"

// React.createElement => ReactElement - JS Object => HTMLElement(render)


const heading = React.createElement("h1", {id:"heading"},"Namaste Priyam from React");
console.log(heading);


//JSX is a HTML like syntax
// JSX(transpiled before it reaches the JS) - PARCEL - Babel

// JSX =>(babel transpiles it to) React.createElement => ReactElement - JS Object => HTMLElement(render)
// Babel converts JSX code to React code , which JS engines understand.(JS Engine doesnot understand JSX)
// To give attribute to JSX , we need to use camelCase
//if we are writing JSX in multiple line , then we need to wrap it in (), as babel need to understand where does JSX ends.

const jsxHeading = <h1 id="heading" className="head"> Namaste Recat using JSX</h1>;
console.log(jsxHeading);




const root= ReactDOM.createRoot(document.getElementById("root"));
root.render(jsxHeading);