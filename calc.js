
document.addEventListener("DOMContentLoaded", function () {

  var firstNumber = null;   
  var selectedOp = null;    
  var shouldResetDisplay = false; 

  
  var container = document.createElement("div");
  container.style.width = "220px";
  container.style.margin = "50px auto";
  container.style.padding = "10px";
  container.style.border = "2px solid #333";
  container.style.borderRadius = "8px";
  container.style.backgroundColor = "#f0f0f0";
  container.style.boxShadow = "0 0 10px rgba(0,0,0,0.2)";
  container.style.fontFamily = "Arial, sans-serif";


  var title = document.createElement("h3");
  title.textContent = "Calculator";
  title.style.textAlign = "center";
  container.appendChild(title);


  var display = document.createElement("input");
  display.type = "text";
  display.readOnly = true;            
  display.value = "0";
  display.style.width = "100%";
  display.style.height = "40px";
  display.style.fontSize = "20px";
  display.style.textAlign = "right";
  display.style.marginBottom = "10px";
  display.style.boxSizing = "border-box";
  container.appendChild(display);


  var buttonsContainer = document.createElement("div");
  buttonsContainer.style.display = "grid";
  buttonsContainer.style.gridTemplateColumns = "repeat(4, 1fr)";
  buttonsContainer.style.gridGap = "5px";
  container.appendChild(buttonsContainer);


  function createButton(text, onClick) {
    var btn = document.createElement("button");
    btn.textContent = text;
    btn.style.height = "40px";
    btn.style.fontSize = "18px";
    btn.style.cursor = "pointer";
    btn.style.borderRadius = "5px";
    btn.style.border = "1px solid #555";
    btn.addEventListener("click", onClick);
    buttonsContainer.appendChild(btn);
  }

  
  function pressNumber(num) {
    if (display.value === "0" || shouldResetDisplay) {
      display.value = num;
      shouldResetDisplay = false;
    } else {
      display.value += num;
    }
  }

  function pressOperator(op) {
    firstNumber = Number(display.value);
    selectedOp = op;
    shouldResetDisplay = true;
  }

  function pressEquals() {
    if (selectedOp == null || firstNumber === null) {
      return;
    }

    var secondNumber = Number(display.value);
    var result;

    if (selectedOp == "+") {
      result = firstNumber + secondNumber;
    } else if (selectedOp == "-") {
      result = firstNumber - secondNumber;
    } else if (selectedOp == "*") {
      result = firstNumber * secondNumber;
    } else if (selectedOp == "/") {
      result = firstNumber / secondNumber;
    }

    display.value = result;
    firstNumber = null;
    selectedOp = null;
    shouldResetDisplay = true;
  }

  function clearAll() {
    display.value = "0";
    firstNumber = null;
    selectedOp = null;
    shouldResetDisplay = false;
  }

  createButton("7", function () { pressNumber("7"); });
  createButton("8", function () { pressNumber("8"); });
  createButton("9", function () { pressNumber("9"); });
  createButton("/", function () { pressOperator("/"); });

  createButton("4", function () { pressNumber("4"); });
  createButton("5", function () { pressNumber("5"); });
  createButton("6", function () { pressNumber("6"); });
  createButton("*", function () { pressOperator("*"); });

  
  createButton("1", function () { pressNumber("1"); });
  createButton("2", function () { pressNumber("2"); });
  createButton("3", function () { pressNumber("3"); });
  createButton("-", function () { pressOperator("-"); });

  createButton("0", function () { pressNumber("0"); });
  createButton("C", function () { clearAll(); });
  createButton("=", function () { pressEquals(); });
  createButton("+", function () { pressOperator("+"); });

  document.body.appendChild(container);
});
