// ============================================================
// ЗАДАНИЕ 1. Класс «Человек»
// ============================================================
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log(`Привет, я ${this.name}, мне ${this.age} лет`);
    }
}

// Тестирование
console.log('=== Задание 1 ===');
const person1 = new Person('Алексей', 25);
const person2 = new Person('Мария', 30);
person1.introduce();
person2.introduce();

// ============================================================
// ЗАДАНИЕ 2. Класс «Прямоугольник»
// ============================================================
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }

    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}

console.log('\n=== Задание 2 ===');
const rect = new Rectangle(5, 10);
console.log(`Площадь: ${rect.getArea()}`);
console.log(`Периметр: ${rect.getPerimeter()}`);

// ============================================================
// ЗАДАНИЕ 3. Класс «Счётчик»
// ============================================================
class Counter {
    constructor() {
        this.count = 0;
    }

    increment() {
        this.count++;
    }

    decrement() {
        this.count--;
    }

    getValue() {
        return this.count;
    }
}

console.log('\n=== Задание 3 ===');
const counter = new Counter();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
console.log(`Текущее значение счётчика: ${counter.getValue()}`);

// ============================================================
// ЗАДАНИЕ 4. Класс «Книга»
// ============================================================
class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }

    getInfo() {
        return `${this.title} (${this.year}) — ${this.author}`;
    }
}

console.log('\n=== Задание 4 ===');
const book1 = new Book('Война и мир', 'Лев Толстой', 1869);
const book2 = new Book('Преступление и наказание', 'Фёдор Достоевский', 1866);
const book3 = new Book('Мастер и Маргарита', 'Михаил Булгаков', 1967);
console.log(book1.getInfo());
console.log(book2.getInfo());
console.log(book3.getInfo());

// ============================================================
// ЗАДАНИЕ 5. Класс «Таймер обратного отсчёта»
// ============================================================
class CountdownTimer {
    constructor(seconds) {
        this.seconds = seconds;
        this.intervalId = null;
    }

    start() {
        // Если уже запущен, не запускаем повторно
        if (this.intervalId) return;

        console.log(`Таймер запущен: ${this.seconds} сек.`);
        this.intervalId = setInterval(() => {
            this.seconds--;
            if (this.seconds > 0) {
                console.log(`Осталось: ${this.seconds} сек.`);
            } else {
                console.log('Время вышло!');
                clearInterval(this.intervalId);
                this.intervalId = null;
            }
        }, 1000);
    }

    reset(newSeconds) {
        // Останавливаем текущий таймер, если он запущен
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.seconds = newSeconds;
        console.log(`Таймер сброшен на ${newSeconds} сек.`);
    }
}

console.log('\n=== Задание 5 ===');
// Для демонстрации используем 5 секунд, но чтобы не ждать, можно уменьшить до 3
const timer = new CountdownTimer(5);
timer.start();
// Через 6 секунд таймер завершится. Можно также сбросить.
// Чтобы не блокировать выполнение, оставим запуск, но в консоли будет видно.

// ============================================================
// ЗАДАНИЕ 6. Класс «Корзина покупок»
// ============================================================
class ShoppingCart {
    constructor() {
        this.items = [];
    }

    addItem(item) {
        this.items.push(item);
    }

    removeItem(item) {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }

    getTotalItems() {
        return this.items.length;
    }

    showItems() {
        console.log('Товары в корзине:', this.items.join(', ') || 'пусто');
    }
}

console.log('\n=== Задание 6 ===');
const cart = new ShoppingCart();
cart.addItem('Яблоки');
cart.addItem('Молоко');
cart.addItem('Хлеб');
cart.removeItem('Молоко');
console.log(`Количество товаров: ${cart.getTotalItems()}`);
cart.showItems();

// ============================================================
// ЗАДАНИЕ 7. Класс «Пароль»
// ============================================================
class Password {
    constructor(value) {
        this.value = value;
    }

    isValid() {
        return this.value.length >= 8;
    }

    mask() {
        if (this.value.length <= 3) {
            return '*'.repeat(this.value.length);
        }
        const visible = this.value.slice(0, 3);
        const hidden = '*'.repeat(this.value.length - 3);
        return visible + hidden;
    }
}

console.log('\n=== Задание 7 ===');
const pass1 = new Password('pass1234');
const pass2 = new Password('short');
console.log(`Пароль "${pass1.value}" валиден? ${pass1.isValid()}, маска: ${pass1.mask()}`);
console.log(`Пароль "${pass2.value}" валиден? ${pass2.isValid()}, маска: ${pass2.mask()}`);

// ============================================================
// ЗАДАНИЕ 8. Класс «Календарь»
// ============================================================
class SimpleCalendar {
    constructor(day, month, year) {
        this.day = day;
        this.month = month;
        this.year = year;
    }

    getDateTime() {
        // Форматируем с ведущими нулями
        const d = String(this.day).padStart(2, '0');
        const m = String(this.month).padStart(2, '0');
        return `${d}.${m}.${this.year}`;
    }
}

console.log('\n=== Задание 8 ===');
const date1 = new SimpleCalendar(5, 12, 2025);
const date2 = new SimpleCalendar(1, 1, 2024);
console.log(date1.getDateTime());
console.log(date2.getDateTime());

// ============================================================
// ЗАДАНИЕ 9. Класс «Калькулятор»
// ============================================================
class Calculator {
    calculate(a, b, operation) {
        switch (operation) {
            case '+': return a + b;
            case '-': return a - b;
            case '*': return a * b;
            case '/': return b !== 0 ? a / b : null; // деление на ноль возвращает null
            default: return null;
        }
    }
}

console.log('\n=== Задание 9 ===');
const calc = new Calculator();
console.log(`5 + 3 = ${calc.calculate(5, 3, '+')}`);
console.log(`5 - 3 = ${calc.calculate(5, 3, '-')}`);
console.log(`5 * 3 = ${calc.calculate(5, 3, '*')}`);
console.log(`10 / 2 = ${calc.calculate(10, 2, '/')}`);
console.log(`10 / 0 = ${calc.calculate(10, 0, '/')}`); // null
console.log(`5 % 3 = ${calc.calculate(5, 3, '%')}`); // null (неподдерживаемая операция)

// ============================================================
// ЗАДАНИЕ 10. Класс «Игрок»
// ============================================================
class Player {
    constructor(name, health = 100, level = 1) {
        this.name = name;
        this.health = health;
        this.level = level;
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health < 0) {
            this.health = 0;
        }
        console.log(`${this.name} получил ${amount} урона. Здоровье: ${this.health}`);
    }

    heal(amount) {
        this.health += amount;
        if (this.health > 100) {
            this.health = 100;
        }
        console.log(`${this.name} вылечился на ${amount}. Здоровье: ${this.health}`);
    }

    levelUp() {
        this.level++;
        console.log(`${this.name} повысил уровень до ${this.level}`);
    }

    getStatus() {
        console.log(`Игрок: ${this.name}, Здоровье: ${this.health}, Уровень: ${this.level}`);
    }
}

console.log('\n=== Задание 10 ===');
const player = new Player('Герой');
player.getStatus();
player.takeDamage(30);
player.takeDamage(80);  // здоровье станет 0
player.heal(50);
player.levelUp();
player.getStatus();

// ============================================================
// Завершение (для таймера – чтобы процесс не завершался сразу)
// ============================================================
console.log('\n✅ Все задания выполнены. Таймер продолжает работать в фоне.');
console.log('Нажмите Ctrl+C для остановки (если таймер активен).');