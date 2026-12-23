import { useState } from 'react';
function StudentCard(props) {
    return (
        <div className='bg-white rounded-lg p-4 shadow-md'>
            <h1>Student Card</h1>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>City: {props.city}</p>
        </div>
    )
}

export default StudentCard;


