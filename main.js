function toJalaliDateString() {
    const now = new Date();
    const { jy, jm, jd } = jalaali.toJalaali(now);
    return `${jy}-${jm}-${jd}`;
}

function toPersianDigits(str) {
    return str.replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
}

function getPersianMonthName(jm) {
    const months = [
        "فروردین",
        "اردیبهشت",
        "خرداد",
        "تیر",
        "مرداد",
        "شهریور",
        "مهر",
        "آبان",
        "آذر",
        "دی",
        "بهمن",
        "اسفند"
    ];
    return months[jm - 1] || "";
}

function getWeekOfMonth(day) {
    return Math.ceil(day / 7);
}

function getPersianWeekString(weekNum) {
    const weeks = ["اول", "دوم", "سوم", "چهارم", "پنجم"];
    return weeks[weekNum - 1] || "";
}

function getCaretCharacterOffsetWithin(element) {
    const selection = window.getSelection();
    let charCount = -1;
    if (selection.focusNode && element.contains(selection.focusNode)) {
        let node = selection.focusNode;
        charCount = selection.focusOffset;

        while (node) {
            if (node === element) break;
            while (node.previousSibling) {
                node = node.previousSibling;
                charCount += (node.textContent || "").length;
            }
            node = node.parentNode;
        }
    }
    return charCount;
}

function setCaretPosition(element, offset) {
    let nodeStack = [element], node, found = false, charCount = 0, range = document.createRange();

    while (nodeStack.length && !found) {
        node = nodeStack.pop();
        if (node.nodeType === 3) { // text node
            const nextCharCount = charCount + node.length;
            if (offset <= nextCharCount) {
                range.setStart(node, offset - charCount);
                range.collapse(true);
                const sel = window.getSelection();
                sel.removeAllRanges();
                sel.addRange(range);
                found = true;
            } else {
                charCount = nextCharCount;
            }
        } else {
            for (let i = node.childNodes.length - 1; i >= 0; i--) {
                nodeStack.push(node.childNodes[i]);
            }
        }
    }
}

function tryReplaceTrigger(text) {
    if (text.endsWith("[rpj]")) {
        const replacedText = text.slice(0, -5) + toJalaliDateString();
        return { replacedText, replaced: true, newCursorOffset: replacedText.length };
    }
    if (text.endsWith("[rpj:p]")) {
        const replacedText = text.slice(0, -7) + toPersianDigits(toJalaliDateString());
        return { replacedText, replaced: true, newCursorOffset: replacedText.length };
    }
    if (text.endsWith("[rpj:w]")) {
        const now = new Date();
        const { jy, jm, jd } = jalaali.toJalaali(now);
        const weekNum = getWeekOfMonth(jd);
        const weekStr = getPersianWeekString(weekNum);
        const monthName = getPersianMonthName(jm);
        const replacedText = text.slice(0, -7) + `هفته ${weekStr} ${monthName}`;
        return { replacedText, replaced: true, newCursorOffset: replacedText.length };
    }
    return { replaced: false };
}

function onInputReplace(event) {
    const el = event.target;

    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        const val = el.value;
        const { replacedText, replaced } = tryReplaceTrigger(val);
        if (replaced) {
            el.value = replacedText;
            el.selectionStart = el.selectionEnd = replacedText.length;
        }
    } else if (el.isContentEditable) {
        const text = el.textContent;
        const caretOffset = getCaretCharacterOffsetWithin(el);
        if (caretOffset === -1) return;

        const beforeCaret = text.slice(0, caretOffset);
        const afterCaret = text.slice(caretOffset);
        const { replacedText, replaced, newCursorOffset } = tryReplaceTrigger(beforeCaret);

        if (replaced) {
            const newText = replacedText + afterCaret;
            el.textContent = newText;

            setCaretPosition(el, newCursorOffset);
        }
    }
}

document.addEventListener("input", onInputReplace, true);
