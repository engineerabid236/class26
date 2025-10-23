import React, { useState } from 'react';

const Toggle = () => {
    const [Show, setShow] = useState(true)
    const showhide = () => {
        if (Show == true) {
            setShow(false)
        }
        else {
            setShow(true)
        }
    }
    return (
        <div>
            {
                Show ? <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quod amet numquam at, minima corrupti aliquam reprehenderit autem aut sint odio odit iure exercitationem enim labore placeat, eveniet, voluptates fuga similique?</p> : <></>
            }
            <button onClick={showhide}>Show/Hide</button>


        </div>
    );
};

export default Toggle;