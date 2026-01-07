"use client";

import { useEffect } from "react";
import { useDencrypt } from "use-dencrypt-effect";

const DecryptText = ({
  values = ["Empty"],
  delay = 5000,
}) => {
  const [result, dencrypt] = useDencrypt(); 

  useEffect(() => {
    let i = 0;

    const action = setInterval(() => {
      dencrypt(values[i]);
      i = i === values.length - 1 ? 0 : i + 1;
    }, delay);

    return () => clearInterval(action);
  }, [dencrypt, values, delay]);

  return <>{result || values[0]}</>;
};

export default DecryptText;
