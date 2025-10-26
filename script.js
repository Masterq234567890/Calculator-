// Screen switch
function openCalculator(){
  document.getElementById("mainMenu").style.display = "none";
  document.getElementById("calculatorSection").style.display = "flex";
}

const d = () => document.getElementById("display");
const p = () => document.getElementById("preview");
const isOp = ch => ['+','-','/','X'].includes(ch);

// Live preview
function updatePreview(){
  let exp = d().value.replace(/X/g,'*');
  // allow only digits, operators + - * / and dot
  if(!/^[d+-*/.]*$/.test(exp)){ p().textContent = ""; return; }  // d for digits, - for literal hyphen [web:19][web:20]
  // empty or ends with operator/dot => no preview
  if(/^[s]*$/.test(exp) || /[+-*/.]$/.test(exp)){ p().textContent = ""; return; } // s for any whitespace [web:26][web:23]
  try{
    const val = eval(exp);
    p().textContent = Number.isFinite(val) ? String(val) : "";
  }catch{
    p().textContent = "";
  }
}

// Input
function addNumber(n){ d().value += n; updatePreview(); }

function addOperator(op){
  const val = d().value;
  if(val === "" && op !== '-') return;
  const last = val.slice(-1);
  if(isOp(last) || last === '.'){ d().value = val.slice(0,-1) + op; }
  else{ d().value += op; }
  updatePreview();
}

function addDot(){
  const val = d().value;
  const token = val.split(/[+-X/]/).pop(); // keep same tokenization, escape - [web:21]
  if(token.includes('.')) return;
  d().value += token.length ? '.' : '0.';
  updatePreview();
}

function clearDisplay(){ d().value = ""; p().textContent = ""; }

function backspace(){ d().value = d().value.slice(0,-1); updatePreview(); }

// Calculate
function calculate(){
  let exp = d().value.replace(/X/g,'*');
  if(/[+-*/.]$/.test(exp)) exp = exp.slice(0,-1); // trim trailing operator/dot [web:21]
  // validate expression: only digits/operators/dot
  if(!/^[d+-*/.]+$/.test(exp)){ d().value = "Error"; p().textContent = ""; return; } // d, escaped - [web:19][web:20]
  try{
    const result = eval(exp);
    d().value = String(result);
    p().textContent = "";
  }catch{
    d().value = "Error";
    p().textContent = "";
  }
}

// If ever using <script type="module">, expose handlers globally:
// window.openCalculator = openCalculator;
