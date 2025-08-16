const MaskedString = (rawVal) => ({
  raw: rawVal,
  toString() {
    return (
      rawVal
        .replace(
          /(^.{3})(.*)(.{3})$/g,
          (match, p1, p2, p3) => `${p1}${"*".repeat(p2.length)}${p3}`
        )
    )
  }
})

const input = document.getElementById("inputEl");
const displayRaw = document.getElementById("display");

let lastVal = MaskedString(input.value);

input.addEventListener("input", onInput);
input.addEventListener("keydown", onKeyDown);
input.addEventListener("selection", onSelection);

function onInput(e) {
  const data = e.data;
  const start = e.target.selectionStart;
  const end = e.target.selectionEnd;

  if (start !== end) { throw new Error("Finally failed. start != pos") }
  if (!data) { return; }

  const pos = start - data.length;

  const newValRaw = lastVal.raw.slice(0, pos) + data + lastVal.raw.slice(pos);

  displayRaw.innerHTML = newValRaw;

  e.target.value = MaskedString(newValRaw);
  e.target.selectionStart = pos + data.length;
  e.target.selectionEnd = pos + data.length;

  lastVal = MaskedString(newValRaw);

  console.log(lastVal.raw);
}

function onKeyDown(e) {
  const start = e.target.selectionStart;
  const end = e.target.selectionEnd;

  if (e.code === "Backspace") {
    const newValRaw = lastVal.raw.slice(0, start - 1) + lastVal.raw.slice(end);
    console.log(e.code, e.target.selectionStart, e.target.selectionEnd, newValRaw)

    displayRaw.innerHTML = newValRaw;

    e.target.value = MaskedString(newValRaw);

    lastVal = MaskedString(newValRaw);
  }
}

function onSelection(e) {
  console.log(e);
}