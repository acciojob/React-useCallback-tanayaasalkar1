import React, { useState, useCallback } from 'react';
import SkillList from './SkillList';

function UseCallbackComp() {

    const [skills, setSkills] = useState([
        'HTML',
        'CSS',
        'JavaScript',
        'React'
    ]);

    const [skillIp, setSkillIp] = useState("");

    // Add skill
    const handleAddSkill = useCallback(() => {

        const newSkill = skillIp.trim();

        if (newSkill === "") return;

        setSkills((prevSkills) => {

            if (prevSkills.some(
                skill => skill.toLowerCase() === newSkill.toLowerCase()
            )) {
                return prevSkills;
            }

            return [...prevSkills, newSkill];
        });

        setSkillIp("");

    }, [skillIp]);


    // Delete skill
    const handleDeleteSkill = useCallback((skillToDelete) => {

        setSkills((prevSkills) =>
            prevSkills.filter(skill => skill !== skillToDelete)
        );

    }, []);


    return (
        <div>

            <h1 id="heading">Skills</h1>

            <input
                type="text"
                id="skill-input"
                value={skillIp}
                onChange={(e) => setSkillIp(e.target.value)}
            />

            <button
                id="skill-add-btn"
                onClick={handleAddSkill}
            >
                Add skill
            </button>

            <SkillList
                skills={skills}
                onDeleteSkill={handleDeleteSkill}
            />

        </div>
    );
}

export default UseCallbackComp;
