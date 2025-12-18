import React from "react";
import ReactDOM from "react-dom";

const planets = ["Mars", "Venus", "Jupiter", "Earth", "Saturn", "Neptune"];

/**
 * 1) Create the mapping function and use it to generate a new array of
 * planets in html called planetsInHTML
 */
function mappingFunction(item, index) {
	return <li>{item}</li>;
}

const planetsInHTML = planets.map(mappingFunction);

// 2) Add the array planetsInHTML inside the innerHTML of this <ul>
const content = (
	<ul className="list-group m-5">
		<li className="list-group-item">Mars</li>
		<li className="list-group-item">Venus</li>
		<li className="list-group-item">Jupiter</li>
		<li className="list-group-item">Earth</li>
		<li className="list-group-item">Saturn</li>
		<li className="list-group-item">Neptune</li>
	</ul>
);

ReactDOM.render(content, document.querySelector("#myDiv"));
