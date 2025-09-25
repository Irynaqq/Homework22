console.log('#5. JavaScript homework example file')

/*
 * #1
 *
 * Створіть функцію counter(), яка має реалізувати лічильник за допомогою замикання:
 * функція може приймати число як аргумент counter(n)
 * якщо число передано у функцію - лічба починається із зазначеного числа
 * якщо ні - то лічба триває
 */
const counter = (function () {
  let current = -1
  return function (n) {
    if (Number.isFinite(n)) {
      current = n
      return current
    }
    current += 1
    return current
  }
})()
/*
 * #2 — counterFactory
 * Об’єкт із методами value/get-set, increment, decrement на базі замикання.
 */
const counterFactory = (function () {
  let count = 0
  return {
    value(n) {
      if (Number.isFinite(n)) count = n
      return count
    },
    increment() {
      count += 1
      return count
    },
    decrement() {
      count -= 1
      return count
    },
  }
})()

/*
 * #3 — myPow(a, b, myPrint)
 * Рекурсивне піднесення до степеня з callback-друком "a^b=res".
 */
function myPrint(a, b, res) {
  return `${a}^${b}=${res}`
}

function myPow(a, b, printCb) {
  function powRec(x, n) {
    if (n === 0) return 1
    if (n < 0) return 1 / powRec(x, -n)
    // оптимізація: швидке піднесення (optional)
    if (n % 2 === 0) {
      const half = powRec(x, n / 2)
      return half * half
    }
    return x * powRec(x, n - 1)
  }
  const res = powRec(a, b)
  return printCb(a, b, res)
}

/*
 * #4 — myMax(arr)
 * Використовує Math.max з apply.
 */
function myMax(arr) {
  return Math.max.apply(null, arr)
}

/*
 * #5 — myMul / myDouble / myTriple
 * Подвоєння/потроєння лише через bind() і myMul().
 */
function myMul(a, b) {
  return a * b
}

const myDouble = myMul.bind(null, 2)
const myTriple = myMul.bind(null, 3)

// ===== Приклади з умови (можеш розкоментувати для перевірки) =====
// console.log(counter()) // 0
// console.log(counter()) // 1
// console.log(counter(100)) // 100
// console.log(counter()) // 101
// console.log(counter()) // 102
// console.log(counter(500)) // 500
// console.log(counter()) // 501
// console.log(counter()) // 502
// console.log(counter(0)) // 0
// console.log(counter()) // 1
// console.log(counter()) // 2

// console.log(counterFactory.value()) // 0
// counterFactory.increment()
// counterFactory.increment()
// counterFactory.increment()
// console.log(counterFactory.value()) // 3
// counterFactory.decrement()
// counterFactory.decrement()
// console.log(counterFactory.value()) // 1
// console.log(counterFactory.value(100)) // 100
// counterFactory.decrement()
// console.log(counterFactory.value()) // 99
// console.log(counterFactory.value(200)) // 200
// counterFactory.increment()
// console.log(counterFactory.value()) // 201

// console.log(myPow(3, 4, myPrint)) // 3^4=81
// console.log(myPow(2, 3, myPrint)) // 2^3=8
// console.log(myPow(2, 0, myPrint)) // 2^0=1
// console.log(myPow(2, -2, myPrint)) // 2^-2=0.25

// const list = [12, 23, 100, 34, 56, 9, 233]
// console.log(myMax(list)) // 233

// console.log(myDouble(3)) // 6
// console.log(myDouble(4)) // 8
// console.log(myDouble(5)) // 10

// console.log(myTriple(3)) // 9
// console.log(myTriple(4)) // 12
// console.log(myTriple(5)) // 15

export { counter, counterFactory, myPow, myMax, myMul, myDouble, myTriple }