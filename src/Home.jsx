import React, { useState } from 'react'
import Button from './components/Button';

export default function Home() {
    const [string, setString] = useState("whatever");

    return (
      <>
        <div
          style={{
            backgroundColor: "black",
            fontSize: "24px",
            fontWeight: "bold",
            color: "red",
          }}
        >
        <button onClick={() => setString("somthing different")}>Change string</button>
        <Button buttonText='Contact me' setString={setString} string={'Navigates to Contact me'} ariaLabel={'Navigates the user from the current page to the contact page'} navigateTo="/contact"></Button>

        <Button buttonText='Home page' setString={setString} string={'‹Navigates to Home page'}></Button>
        <Button buttonText='About me' setString={setString} string={'Navigates to About me'}></Button>
        </div>
        <p>{string}</p>
      </>
    );
  };
