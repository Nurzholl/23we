function sqareCalculator(side){
    if (typeof side !== 'number' || side <= 0 || isNaN(side)){
        return'Ошибка: оба значения должны быть числами';
    }
    const area = side * side;
    const perimeter = 4 * side;
     return {
        сторона:side,
        площадь:area,
        периметр:perimeter
     };
}
console.log('квадрат со стороной 5:', sqareCalculator(5));
console.log(' площадь:', sqareCalculator(5).площадь);
console.log('периметр:', sqareCalculator(5).периметр);

function rectangleCalculator(a,b)
{
    if (typeof a !== 'number' || typeof b !== 'number' || a <=0 || b <= 0 || isNaN(a) || isNaN(b)){
        return
    } 
     const area = a * b;
    const perimeter = 2 * (a + b);
    return {
        сторона_a:a,
        сторона_b:b,
        площадь:area,
        периметр:perimeter
     };
}
console.log('прямоуголник 4x6', sqareCalculator(4, 6));
console.log(' площадь:', sqareCalculator(4, 6).площадь);
console.log('периметр:', sqareCalculator(4, 6).периметр);

function circleCalculator(radius){
    if (typeof radius !== 'number' || radius <= 0 || isNaN(radius)){
        return'Ошибка: оба значения должны быть числами';
    }
    const pi = Math.PI;
    const area = pi * radius * radius;
    const circumference =2 * pi * radius ;
     return {
        сторона:radius,
        площадь_круга:area,
        длина_окружности:circumference
     };
    }
    console.log('Круг с радиусом 3', sqareCalculator(3));
console.log(' площадь:', sqareCalculator(3).площадь_круга);
console.log(' длина_окружности:', sqareCalculator(3). длина_окружности);

function triangleCalculator(a, b, c) {
   
    if (typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number' || 
        a <= 0 || b <= 0 || c <= 0 || isNaN(a) || isNaN(b) || isNaN(c)) {
        return 'Ошибка: стороны должны быть положительными числами';
    }
    
    if (a + b <= c || a + c <= b || b + c <= a) {
        return 'Ошибка: треугольник с такими сторонами не существует';
    }
    
    const semiPerimeter = (a + b + c) / 2;
    
    const area = Math.sqrt(semiPerimeter * 
                          (semiPerimeter - a) * 
                          (semiPerimeter - b) * 
                          (semiPerimeter - c));
    
    const perimeter = a + b + c;
    
    return {
        сторона_a: a,
        сторона_b: b,
        сторона_c: c,
        площадь: area,
        периметр: perimeter,
        полупериметр: semiPerimeter
    };
}

console.log('Треугольник 3x4x5:', triangleCalculator(3, 4, 5));
console.log('Площадь:', triangleCalculator(3, 4, 5).площадь);
console.log('Периметр:', triangleCalculator(3, 4, 5).периметр);

function solveQuadratic(a, b, c) {
  
    if (typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number' || 
        isNaN(a) || isNaN(b) || isNaN(c)) {
        return 'Ошибка: все коэффициенты должны быть числами';
    }
    
    if (a === 0) {
        return 'Ошибка: это не квадратное уравнение (a не может быть равно 0)';
    }
    
    const discriminant = b * b - 4 * a * c;
    
    if (discriminant > 0) {
        const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        return {
            уравнение: `${a}x² + ${b}x + ${c} = 0`,
            дискриминант: discriminant,
            корни: [x1, x2],
            количество_корней: 2,
            x1: x1,
            x2: x2
        };
    } else if (discriminant === 0) {
        const x = -b / (2 * a);
        return {
            уравнение: `${a}x² + ${b}x + ${c} = 0`,
            дискриминант: discriminant,
            корни: [x],
            количество_корней: 1,
            x: x
        };
    } else {
        return {
            уравнение: `${a}x² + ${b}x + ${c} = 0`,
            дискриминант: discriminant,
            количество_корней: 0,
            сообщение: 'Действительных корней нет'
        };
    }
}

console.log('№1 Квадратное уравнение:');
console.log('x² - 5x + 6 = 0:', solveQuadratic(1, -5, 6));
console.log('x² - 4x + 4 = 0:', solveQuadratic(1, -4, 4));
console.log('x² + x + 1 = 0:', solveQuadratic(1, 1, 1));// Функция для проверки тройки Пифагора
function isPythagoreanTriple(a, b, c) {
  
    if (typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number' ||
        isNaN(a) || isNaN(b) || isNaN(c)) {
        return 'Ошибка: все числа должны быть числами';
    }
    
    if (a <= 0 || b <= 0 || c <= 0) {
        return 'Ошибка: все числа должны быть положительными';
    }
    
    const numbers = [a, b, c];
    const max = Math.max(a, b, c);
    
    const others = numbers.filter(n => n !== max);
    
    const sumOfSquares = others[0] ** 2 + others[1] ** 2;
    const maxSquare = max ** 2;
    const isPythagorean = Math.abs(sumOfSquares - maxSquare) < 0.0001;
    
    return {
        числа: [a, b, c],
        наибольшее: max,
        два_меньших: others,
        сумма_квадратов_меньших: sumOfSquares,
        квадрат_наибольшего: maxSquare,
        является_тройкой_Пифагора: isPythagorean
    };
}

console.log('\n№2 Проверка тройки Пифагора:');
console.log('3, 4, 5:', isPythagoreanTriple(3, 4, 5));
console.log('5, 12, 13:', isPythagoreanTriple(5, 12, 13));
console.log('2, 3, 4:', isPythagoreanTriple(2, 3, 4));
function findDivisors(n) {
    
    if (typeof n !== 'number' || isNaN(n)) {
        return 'Ошибка: введите число';
    }
    
    if (n <= 0 || !Number.isInteger(n)) {
        return 'Ошибка: число должно быть положительным целым';
    }
    
    const divisors = [];
    
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            divisors.push(i);
        }
    }
    
    return {
        число: n,
        количество_делителей: divisors.length,
        делители: divisors,
        простые_делители: divisors.filter(d => isPrime(d))
    };
}

function isPrime(num) {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
}

console.log('\n№3 Делители числа:');
console.log('Делители 12:', findDivisors(12));
console.log('Делители 28:', findDivisors(28));
console.log('Делители 17:', findDivisors(17));

function findCommonDivisors(a, b) {
   
    if (typeof a !== 'number' || typeof b !== 'number' || isNaN(a) || isNaN(b)) {
        return 'Ошибка: оба значения должны быть числами';
    }
    
    if (a <= 0 || b <= 0 || !Number.isInteger(a) || !Number.isInteger(b)) {
        return 'Ошибка: числа должны быть положительными целыми';
    }
    
    const divisorsA = [];
    const divisorsB = [];
    const commonDivisors = [];
    
    for (let i = 1; i <= a; i++) {
        if (a % i === 0) {
            divisorsA.push(i);
        }
    }
    
    for (let i = 1; i <= b; i++) {
        if (b % i === 0) {
            divisorsB.push(i);
        }
    }
    
   
    for (let divisor of divisorsA) {
        if (divisorsB.includes(divisor)) {
            commonDivisors.push(divisor);
        }
    }
    
    return {
        число1: a,
        число2: b,
        делители_первого: divisorsA,
        делители_второго: divisorsB,
        общие_делители: commonDivisors,
        количество_общих: commonDivisors.length,
        НОД: Math.max(...commonDivisors) 
    };
}

console.log('\n№4 Общие делители двух чисел:');
console.log('Общие делители 12 и 18:', findCommonDivisors(12, 18));
console.log('Общие делители 24 и 36:', findCommonDivisors(24, 36));
console.log('Общие делители 7 и 13:', findCommonDivisors(7, 13));
function findGCD(a, b) {
   
    if (typeof a !== 'number' || typeof b !== 'number' || isNaN(a) || isNaN(b)) {
        return 'Ошибка: оба значения должны быть числами';
    }
    
    if (a <= 0 || b <= 0 || !Number.isInteger(a) || !Number.isInteger(b)) {
        return 'Ошибка: числа должны быть положительными целыми';
    }
    
    const originalA = a;
    const originalB = b;
    
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    
    const gcd = a;
    
    const commonDivisors = [];
    for (let i = 1; i <= gcd; i++) {
        if (originalA % i === 0 && originalB % i === 0) {
            commonDivisors.push(i);
        }
    }
    
    return {
        число1: originalA,
        число2: originalB,
        НОД: gcd,
        все_общие_делители: commonDivisors
    };
}

function gcdRecursive(a, b) {
    if (b === 0) return a;
    return gcdRecursive(b, a % b);
}

console.log('\n№5 Наибольший общий делитель (НОД):');
console.log('НОД(24, 36):', findGCD(24, 36));
console.log('НОД(17, 19):', findGCD(17, 19));
console.log('НОД(48, 72):', findGCD(48, 72));
console.log('НОД рекурсивно(24, 36):', gcdRecursive(24, 36));

