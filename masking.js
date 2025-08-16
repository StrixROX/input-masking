class MaskedString {
  static create(string, maskSelectors) {
    let __string = string;
    const __mask = maskSelectors;

    const getMaskedString = () => {
      let maskedString = "";

      let currentMaskIdx = 0;

      let lastMaskEndPos = 0;

      let i = 0;
      while (i < __string.length) {
        const currentMask = __mask[currentMaskIdx];
        if (!currentMask) break;

        if (
          (!currentMask.length || i < lastMaskEndPos + currentMask.length) &&
          currentMask.selector.test(__string[i])
        ) {
          maskedString += currentMask.mask ?? __string[i];
          i++;
        } else {
          lastMaskEndPos = i;
          currentMaskIdx += 1;
        }
      }

      return maskedString;
    };

    const inputHandlers = {
      insertText: (e) => {
        const startPos = e.target.selectionStart;

        if (startPos === __string.length) {
          __string += e.data;
        } else if (startPos < __string.length) {
          __string =
            __string.slice(0, startPos) + e.data + __string.slice(startPos);
        }

        return { cusrorPosition: startPos + e.data.length };
      },
      deleteContentBackward: (e) => {
        const startPos = e.target.selectionStart;

        if (startPos === 0) {
          __string = __string;
        } else if (startPos === __string.length) {
          __string = __string.slice(0, -1);
        } else if (startPos < __string.length) {
          __string = __string.slice(0, startPos - 1) + __string.slice(startPos);
        }

        return { cusrorPosition: startPos - 1 };
      },
      deleteContentForward: (e) => {
        const startPos = e.target.selectionStart;

        if (startPos === 0) {
          __string = __string.slice(1);
        } else if (startPos === __string.length) {
          __string = __string;
        } else if (startPos < __string.length) {
          __string = __string.slice(0, startPos) + __string.slice(startPos + 1);
        }

        return { cusrorPosition: startPos };
      },
    };

    const inputHandlerBuilder = (e) => {
      if (inputHandlers[e.inputType]) {
        e.preventDefault();
        const { cusrorPosition } = inputHandlers[e.inputType](e);

        e.target.value = getMaskedString();
        e.target.selectionStart = cusrorPosition;
        e.target.selectionEnd = cusrorPosition;
        e.target.dispatchEvent(
          new Event("input", { target: { value: getMaskedString() } })
        );
      } else {
        console.log("Unrecognized event:", e.inputType, e.data, e);
      }
    };

    const accessHandler = {
      get value() {
        return __string;
      },
      toString: getMaskedString,
      bindInput(el) {
        el.value = this.toString();

        el.addEventListener("beforeinput", inputHandlerBuilder);
      },
      unbindInput(el) {
        el.removeEventListener("beforeinput", inputHandlerBuilder);
      },
    };

    return accessHandler;
  }
}
