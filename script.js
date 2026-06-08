// Алфавиты (русский с Ё, английский)
const rusLow = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
const engLow = 'abcdefghijklmnopqrstuvwxyz';

// Функция шифрования/дешифрования
function caesar(text, shift) {
    // Определяем язык по наличию русских букв
    let alphabet = /[а-яё]/i.test(text) ? rusLow : engLow;
    let result = '';
    for (let i = 0; i < text.length; i++) {
        let ch = text[i];
        let lower = ch.toLowerCase();
        if (alphabet.includes(lower)) {
            let idx = (alphabet.indexOf(lower) + shift) % alphabet.length;
            if (idx < 0) idx += alphabet.length;
            let newChar = alphabet[idx];
            // Сохраняем регистр
            result += (ch === ch.toUpperCase()) ? newChar.toUpperCase() : newChar;
        } else {
            result += ch;
        }
    }
    return result;
}

// Обработчики кнопок
function encrypt() {
    let text = document.getElementById('inputText').value;
    let shift = parseInt(document.getElementById('shift').value) || 0;
    document.getElementById('output').innerText = caesar(text, shift);
}

function decrypt() {
    let text = document.getElementById('inputText').value;
    let shift = parseInt(document.getElementById('shift').value) || 0;
    document.getElementById('output').innerText = caesar(text, -shift);
}

function copyResult() {
    let res = document.getElementById('output').innerText;
    if (res) {
        document.getElementById('inputText').value = res;
    } else {
        alert("Нет результата для копирования.");
    }
}

function clearAll() {
    document.getElementById('inputText').value = '';
    document.getElementById('output').innerText = '';
    document.getElementById('shift').value = '3';
}