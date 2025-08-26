import React from 'react';
import styled from 'styled-components';

const Button = () => {
  return (
    <StyledWrapper>
     <a href='#contact'>
     <button className='mt-7 cursor-pointer' >
        <div>
          <span>
            <p>Contect Me</p>
          </span>
        </div>
        <div>
          <span>
            <p>Lets Talk</p>
          </span>
        </div>
      </button>
     </a>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  button {
 
   outline: 0;
   border: 0;
   display: flex;
   flex-direction: column;
   width: 100%;
   max-width: 140px;
   height: 50px;
   border-radius: 0.5em;
   box-shadow: 0 0.625em 1em 0 rgba(30, 143, 255, 0.35);
   overflow: hidden;
  }

  button div {
   transform: translateY(0px);
   width: 100%;
  }

  button,
  button div {
   transition: 0.6s cubic-bezier(.16,1,.3,1);
  }

  button div span {
   display: flex;
   align-items: center;
   justify-content: space-between;
   height: 50px;
   padding: 3px 16px;
  }

  button div:nth-child(1) {
   background-color: #6C2C8A;
  }

  button div:nth-child(2) {
   background-color: #B621D7;
  }

  button:hover {
   box-shadow: 0 0.625em 1em 0 rgba(33, 220, 98, 0.35);
  }

  button:hover div {
   transform: translateY(-50px);
  }

  button p {
   font-size: 17px;
   font-weight: bold;
   color: #ffffff;
  }

  button:active {
   transform: scale(0.95);
  }`;

export default Button;
