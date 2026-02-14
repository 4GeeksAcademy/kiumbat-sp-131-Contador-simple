import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import TaskTimerApp from "./TaskTimerApp";

//create your first component
const Home = () => {
	return (
		<div className="text-center">
        <TaskTimerApp />
		</div>
	);
};

export default Home;