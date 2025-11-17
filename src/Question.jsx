import React, { useState } from "react";

const Question = (props) => {
  const { title, info } = props;
  const [visible, setVisible] = useState(false);
  // add a state variable here
  const showAnswer = () => {
    setVisible(!visible);
  };

  return (
    <article className="question">
      <header>
        <h4>{title}</h4>
        {/* make this toggle functionality onClick */}
        <button className="btn" onClick={showAnswer}>
          {visible === true ? "-" : "+"}
        </button>
      </header>
      {visible && <p>{info}</p>}
    </article>
  );
};

export default Question;
