console.log("debugger loaded");
const huggingFaceToken = "REPLACE_ME";
const submitBtn = document.querySelector(".submit-btn");
const responseBox = document.getElementById("response-box");
const codeBox = document.getElementById("code");
const history = ["The user is requesting help with debugging their program. Send your response in a json format with the keys, fixed-code: and response: where fixed-code: is the corrected code and response: is your explanantion of the issue and what needs to be done to fix it. Following will be the jsons containing the user's code since the beginning of the chat sorted by code language(key: type), their broken code (key: code), and the user's explanation (key: error)"];

let processing = false;

const getAnswer = (query) => {
  // console.log(query);

  fetch("https://router.huggingface.co/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${huggingFaceToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-120b",
      messages: [{
        role: "user",
        content: `${query}`
      }]
      // TODO: add any other key-value pairs needed in the body
      //       you can check the API documentation for that
    }),
  })
    .then(response => response.json())
    .then((data) => {
      const response = JSON.parse(data.choices[0].message.content);
    //   console.log(data);
    //   console.log(response);
      responseBox.innerText = response["response"];
      codeBox.value = response["fixed-code"];
    });
    return false;
};

const buildQuery = (type, userMsg, code) => {
    const queryObject = {"type": type, "code": code, "error": userMsg};
    // console.log(queryObject);
    const query = `${history} Here is the user's most recent submission: ${JSON.stringify(queryObject)} Only respond with the json, do not refer to these instruction`;
    history.push(JSON.stringify(queryObject));
    //  Here is the user's code, the code is in ${type}: ${code} (END OF CODE - NOT FROM USER) Here is the user's explanation: ${userMsg}. If the user is resending the code again, chat history will be here: ${history} | Only respond with the json, do not refer to these instruction
    return query;
};

submitBtn.addEventListener("click", () => {
    if(!processing) {
        processing = true
        const type = document.querySelector(".panel-select").value;
        const userMsg = document.getElementById("chat").value;
        const code = codeBox.value;
        if (responseBox.innerText != "Response will be here") {
            history.push(`Your previous response: ${responseBox.innerText}`);
        }
        // console.log(type);
        // console.log(userMsg);
        // console.log(code);
        // console.log(history);
        processing = getAnswer(buildQuery(type, userMsg, code, history));
    }
})