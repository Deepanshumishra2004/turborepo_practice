"use client";

import { ReactNode } from "react";

interface ButtonProps{
  character : string
}

export const Button = ({character}:ButtonProps) => {
  return (
    <button style={{
      width: "8vw",
      height:"4vh",
      backgroundColor:"gray"
    }}>
      {character}
    </button>
  );
};
