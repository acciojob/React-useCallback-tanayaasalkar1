import React from 'react';

function SkillList({ skills, onDeleteSkill }) {

    console.log("SkillList rendered");

    return (
        <ul>
            {skills.map((skill, index) => (

                <li key={index} id={`skill-number-${index}`}>

                    {skill}

                    <button onClick={() => onDeleteSkill(skill)}>
                        Delete
                    </button>

                </li>

            ))}
        </ul>
    );
}

export default React.memo(SkillList);
