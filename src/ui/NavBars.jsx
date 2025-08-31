import React from "react";
import styled from "styled-components";
import { useAppContext } from "../contexts/AppApi";

const NavBars = () => {
  const { isNavOpen, setIsNavOpen, themeToggle } = useAppContext();

  return (
    <StyledWrapper>
      <div>
        <input
          type="checkbox"
          id="checkbox"
          checked={isNavOpen}
          onChange={() => {
            setIsNavOpen(!isNavOpen);
            console.log(isNavOpen);
          }}
        />
        <label htmlFor="checkbox" className="toggle">
          <div
            className={`bars ${themeToggle ? "bg-white" : "bg-black"}`}
            id="bar1"
          />
          <div
            className={`bars ${themeToggle ? "bg-white" : "bg-black"}`}
            id="bar2"
          />
          <div
            className={`bars ${themeToggle ? "bg-white" : "bg-black"}`}
            id="bar3"
          />
        </label>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  #checkbox {
    display: none;
  }

  .toggle {
    position: relative;
    width: 35px;
    height: 30px;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition-duration: 0.5s;
  }

  .bars {
    width: 100%;
    height: 4px;
    border-radius: 4px;
  }

  #bar2 {
    transition-duration: 0.8s;
  }

  #bar1,
  #bar3 {
    width: 70%;
  }

  #checkbox:checked + .toggle .bars {
    position: absolute;
    transition-duration: 0.5s;
  }

  #checkbox:checked + .toggle #bar2 {
    transform: scaleX(0);
    transition-duration: 0.5s;
  }

  #checkbox:checked + .toggle #bar1 {
    width: 100%;
    transform: rotate(45deg);
    transition-duration: 0.5s;
  }

  #checkbox:checked + .toggle #bar3 {
    width: 100%;
    transform: rotate(-45deg);
    transition-duration: 0.5s;
  }

  #checkbox:checked + .toggle {
    transition-duration: 0.5s;
    transform: rotate(180deg);
  }
`;

export default NavBars;
