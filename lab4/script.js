// Лабораторная работа №4
// Переменные, типы данных, функции в JavaScript

console.log("=== Лабораторная работа №4 ===\n");

// ============================================
// Задание 2: Создание переменной с именем пользователя
// ============================================
console.log("=== Задание 2: Переменная с именем пользователя ===");

let userName = "Анна"; // Используем let, так как имя может измениться
console.log("Имя пользователя:", userName);

// Пример с const (если имя не должно меняться)
const USER_NAME_CONST = "Иван";
console.log("Имя пользователя (const):", USER_NAME_CONST);

console.log("\n"); // Пустая строка для разделения заданий

// ============================================
// Задание 3: Числовые переменные и их сумма
// ============================================
console.log("=== Задание 3: Сумма двух чисел ===");

let number1 = 15; // Первое число
let number2 = 27; // Второе число
let sum = number1 + number2;

console.log("Число 1:", number1);
console.log("Число 2:", number2);
console.log("Сумма:", sum);

// Дополнительно: пример с разными типами чисел
let price = 99.99; // Число с плавающей точкой
let count = 3;     // Целое число
let total = price * count;
console.log(`${price} * ${count} = ${total}`);

console.log("\n");

// ============================================
// Задание 4: Функция приветствия
// ============================================
console.log("=== Задание 4: Функция приветствия ===");

// Объявление функции
function sayHello(name) {
    console.log("Привет, " + name + "!"); // Конкатенация строк
    // Альтернативный способ с шаблонными строками:
    // console.log(`Привет, ${name}!`);
}

// Вызов функции с разными именами
sayHello("Анна");
sayHello("Максим");
sayHello("Елена");

console.log("\n");

// ============================================
// Задание 5: Функция возврата квадрата числа
// ============================================
console.log("=== Задание 5: Функция квадрата числа ===");

function square(num) {
    return num * num; // Возвращаем квадрат числа
}

// Использование функции
let numberForSquare = 8;
let squaredResult = square(numberForSquare);

console.log(`Квадрат числа ${numberForSquare} = ${squaredResult}`);
console.log(`Квадрат числа 5 = ${square(5)}`);
console.log(`Квадрат числа 12 = ${square(12)}`);

// Демонстрация работы с возвращаемым значением
let side = 4;
let area = square(side); // Площадь квадрата
console.log(`Площадь квадрата со стороной ${side} = ${area}`);

console.log("\n");

// ============================================
// Задание 6: Мини-калькулятор в консоли
// ============================================
console.log("=== Задание 6: Мини-калькулятор в консоли ===");

function miniCalculator() {
    // Получаем данные от пользователя через prompt
    let input1 = prompt("Введите первое число:");
    let input2 = prompt("Введите второе число:");

    // Преобразуем строки в числа
    let num1 = Number(input1);
    let num2 = Number(input2);

    // Проверка на корректность ввода
    if (isNaN(num1) || isNaN(num2)) {
        console.log("Ошибка: Пожалуйста, введите числа!");
        return;
    }

    // Вычисляем сумму
    let sumResult = num1 + num2;

    // Выводим результат в консоль
    console.log("Результат мини-калькулятора:");
    console.log(`${num1} + ${num2} = ${sumResult}`);
    
    // Дополнительно: показываем типы данных
    console.log("Тип первого значения до преобразования:", typeof input1);
    console.log("Тип первого числа после преобразования:", typeof num1);
}

// Запускаем мини-калькулятор
// Раскомментируйте следующую строку для запуска калькулятора:
miniCalculator();

// ============================================
// Дополнительные примеры для закрепления материала
// ============================================
console.log("\n=== Дополнительные примеры ===");

// Пример 1: Различные типы данных
console.log("--- Типы данных ---");

let stringVar = "Это строка";           // string
let numberVar = 42;                     // number
let booleanVar = true;                  // boolean
let nullVar = null;                     // null
let undefinedVar;                        // undefined

console.log("stringVar:", stringVar, "тип:", typeof stringVar);
console.log("numberVar:", numberVar, "тип:", typeof numberVar);
console.log("booleanVar:", booleanVar, "тип:", typeof booleanVar);
console.log("nullVar:", nullVar, "тип:", typeof nullVar); // Особенность: typeof null возвращает "object"
console.log("undefinedVar:", undefinedVar, "тип:", typeof undefinedVar);

// Пример 2: Работа с разными типами операций
console.log("\n--- Операции с числами ---");

let a = 10;
let b = 3;

console.log(`${a} + ${b} = ${a + b}`);
console.log(`${a} - ${b} = ${a - b}`);
console.log(`${a} * ${b} = ${a * b}`);
console.log(`${a} / ${b} = ${a / b}`);
console.log(`${a} % ${b} = ${a % b}`); // Остаток от деления

// Пример 3: Преобразование типов
console.log("\n--- Преобразование типов ---");

let strNumber = "123";
let convertedNumber = Number(strNumber);
console.log(`Строка "${strNumber}" преобразована в число:`, convertedNumber);
console.log(`Тип после преобразования:`, typeof convertedNumber);

let numToString = String(456);
console.log(`Число 456 преобразовано в строку:`, numToString);
console.log(`Тип после преобразования:`, typeof numToString);

// Пример 4: Функция с несколькими параметрами
console.log("\n--- Функция с несколькими параметрами ---");

function calculateRectangle(width, height) {
    let area = width * height;
    let perimeter = 2 * (width + height);
    
    return {
        area: area,
        perimeter: perimeter
    };
}

let rectangle = calculateRectangle(5, 3);
console.log("Прямоугольник 5x3:");
console.log("Площадь:", rectangle.area);
console.log("Периметр:", rectangle.perimeter);

// Итоговое сообщение
console.log("\n=== Лабораторная работа выполнена ===");
console.log("Проверьте все задания в консоли");
console.log("Для запуска мини-калькулятора раскомментируйте вызов функции miniCalculator()");