import React, { useCallback, useEffect, useRef, useState } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [characters, setCharacters] = useState(false);
  const [password, setPassword] = useState("");
  // THIS IS USED WHEN A FUNCTION IS CALLED AGAIN AND AGAIN IT CASSHES AND WAHT EVER THE VALUE CHANGES IN IT WILL CHANGE AND REMAINING WILL STILL THE SAME

  const copyPassword = useCallback(() => {
    // use ref is used to higlight the selected elemensts
    passwrodRef.current?.select();
    // can rnage the value
    password.current?.setSelectionRange(0, 3);
    window.navigator.clipboard.writeText(password);
  }, [password]);
  // ref hook is used to call the refrenses of the var and function etc
  // to copy the passwaord
  const passwrodRef = useRef(null);
  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) str += "0123456789";
    if (characters) str += "$#@!%^&*(){}~";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, number, characters, setPassword]);

  useEffect(() => {
    generatePassword();
  }, [number, characters, length]);
  return (
    <>
      <div className="w-full h-screen bg-gray-900  flex justify-center pt-10">
        <div className="w-[600px] h-[300px] rounded-2xl bg-gray-700 p-6 ">
          <p className="text-white text-2xl text-center">Password Generator</p>

          <div className="flex gap-3 justify-center pt-5">
            <input
              type="text"
              placeholder="generate"
              value={password}
              readOnly
              ref={passwrodRef}
              className="bg-white text-green-500 px-4 py-2 rounded-2xl"
            />
            <button
              className="bg-white px-4 py-2 rounded-2xl"
              onClick={copyPassword}
            >
              copy
            </button>
          </div>
          <div className="pt-8">
            <div className="text-white flex items-center gap-2 justify-center">
              <input
                type="range"
                min={6}
                max={20}
                onChange={(e) => {
                  setLength(e.target.value);
                }}
                value={length}
              />
              <label>Length: {length}</label>
              <input
                type="checkbox"
                defaultChecked={number}
                id="numberInput"
                onChange={() => {
                  setNumber((prev) => !prev);
                }}
              />
              <label htmlFor="">Numbers</label>
              <input
                type="checkbox"
                defaultChecked={characters}
                id="charInput"
                onChange={() => {
                  setCharacters((prev) => !prev);
                }}
              />
              <label htmlFor="">Characters</label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
