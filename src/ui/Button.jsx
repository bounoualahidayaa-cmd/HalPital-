import React from "react";
import styled from "styled-components";

const BookingButton = ({ size = "small", children }) => {
  return (
    <ButtonWrapper size={size}>
      <button className="btn">{children}</button>
    </ButtonWrapper>
  );
};

const ButtonWrapper = styled.div`
  .btn {
    --mainColor-light: #d2691e;
    --mainColor-dark: #c04000;

    padding: ${(props) =>
      props.size === "small"
        ? "0.5rem 1.25rem"
        : props.size === "large"
        ? "0.75rem 2rem"
        : "0.6rem 1.75rem"};

    background-color: transparent;
    border-radius: 0.5rem;
    border: 1px solid var(--mainColor-light);
    transition: 0.5s;
    position: relative;
    overflow: hidden;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.875rem; /* text-sm */
    font-family: "Roboto", "Segoe UI", sans-serif;
    text-transform: uppercase;
    color: var(--mainColor-light);
    z-index: 1;
  }

  .btn::after,
  .btn::before {
    content: "";
    display: block;
    height: 100%;
    width: 100%;
    position: absolute;
    inset: 50%;
    z-index: -1;
    transform: skew(90deg) translate(-50%, -50%);
    background-color: var(--mainColor-light);
    transition: 0.5s ease-out;
  }

  .btn::before {
    transform: skew(90deg) rotate(180deg) translate(-50%, -50%);
  }

  .btn:hover::after {
    transform: skew(45deg) translate(-50%, -50%);
  }

  .btn:hover::before {
    transform: skew(45deg) rotate(180deg) translate(-50%, -50%);
  }

  .btn:hover {
    color: white;
  }

  /* Dark Mode Support */
  @media (prefers-color-scheme: dark) {
    .btn {
      border-color: var(--mainColor-dark);
      color: var(--mainColor-dark);
    }
    .btn::after,
    .btn::before {
      background-color: var(--mainColor-dark);
    }
  }
`;

export default BookingButton;
