import React from 'react';
import { FaGithub } from 'react-icons/fa'; // Importing the GitHub icon from react-icons

const GithubLink = ({GithubLink}) => {
  return (
    <a href={GithubLink} target="_blank" className="z-10 cursor-pointer text-[#fff]">      
        <FaGithub size={30} />      
    </a>
  );
};

export default GithubLink;