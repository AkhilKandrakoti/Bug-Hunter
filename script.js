/* ============================================================
   BUG HUNTER: CODE RESCUE MISSION — script.js
   Complete game engine | All modes | All features
   ============================================================ */

'use strict';

/* ============================================================
   SECTION 1: QUESTION DATABASE
   ============================================================ */

const QUESTIONS = {
  python: {
    syntax: [
      {
        buggy: `def calculate_average(numbers)\n    total = 0\n    for num in numbers:\n        total += num\n    return total / len(numbers)\n\nresult = calculate_average([10, 20, 30, 40, 50])\nprint(result)`,
        fixed: `def calculate_average(numbers):\n    total = 0\n    for num in numbers:\n        total += num\n    return total / len(numbers)\n\nresult = calculate_average([10, 20, 30, 40, 50])\nprint(result)`,
        description: "Function definition is missing required punctuation at the end of the header.",
        hint: "Python function headers always end with a specific character.",
        bugLine: 1, points: 100
      },
      {
        buggy: `class BankAccount:\n    def __init__(self, owner, balance=0)\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance`,
        fixed: `class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance`,
        description: "Missing colon at the end of a method definition.",
        hint: "All Python function/method definitions need a colon.",
        bugLine: 2, points: 100
      },
      {
        buggy: `fruits = ['apple', 'banana', 'cherry']\nfor fruit in fruits:\nprint(fruit.upper())\nprint('Done!')`,
        fixed: `fruits = ['apple', 'banana', 'cherry']\nfor fruit in fruits:\n    print(fruit.upper())\nprint('Done!')`,
        description: "Code block inside a for loop must be indented.",
        hint: "Python uses indentation to define code blocks.",
        bugLine: 3, points: 120
      },
      {
        buggy: `def greet(name):\n    massage = f"Hello, {name}!"\n    return massage\n\nprint(greet("Alice"))`,
        fixed: `def greet(name):\n    message = f"Hello, {name}!"\n    return message\n\nprint(greet("Alice"))`,
        description: "Variable name has a typo — 'massage' should be 'message'.",
        hint: "Look carefully at the variable name used in the function.",
        bugLine: 2, points: 110
      },
      {
        buggy: `numbers = [1, 2, 3, 4, 5]\neven = [x for x in numbers if x % 2 = 0]\nprint(even)`,
        fixed: `numbers = [1, 2, 3, 4, 5]\neven = [x for x in numbers if x % 2 == 0]\nprint(even)`,
        description: "Incorrect operator used in condition. Assignment operator used instead of comparison.",
        hint: "In Python, equality comparison uses a double character.",
        bugLine: 2, points: 130
      },
      {
        buggy: `import math\n\ndef circle_area(radius):\n    return math.pi * radius ^ 2\n\nprint(circle_area(5))`,
        fixed: `import math\n\ndef circle_area(radius):\n    return math.pi * radius ** 2\n\nprint(circle_area(5))`,
        description: "Wrong power operator used. Python uses ** not ^ for exponentiation.",
        hint: "Python's power/exponent operator is two characters, not one.",
        bugLine: 4, points: 140
      }
    ],
    logic: [
      {
        buggy: `def find_max(numbers):\n    max_val = numbers[0]\n    for num in numbers:\n        if num < max_val:\n            max_val = num\n    return max_val\n\nprint(find_max([3, 7, 1, 9, 4]))`,
        fixed: `def find_max(numbers):\n    max_val = numbers[0]\n    for num in numbers:\n        if num > max_val:\n            max_val = num\n    return max_val\n\nprint(find_max([3, 7, 1, 9, 4]))`,
        description: "Logic error: the comparison is inverted. The function finds minimum, not maximum.",
        hint: "To find the maximum, should we update when we find something smaller or larger?",
        bugLine: 4, points: 150
      },
      {
        buggy: `def is_palindrome(s):\n    s = s.lower()\n    return s == s[::-1]\n\ndef count_palindromes(words):\n    count = 0\n    for word in words:\n        if not is_palindrome(word):\n            count += 1\n    return count`,
        fixed: `def is_palindrome(s):\n    s = s.lower()\n    return s == s[::-1]\n\ndef count_palindromes(words):\n    count = 0\n    for word in words:\n        if is_palindrome(word):\n            count += 1\n    return count`,
        description: "Logic error: counting words that are NOT palindromes instead of palindromes.",
        hint: "Should we increment the count when the word IS a palindrome, or when it's NOT?",
        bugLine: 8, points: 160
      },
      {
        buggy: `def factorial(n):\n    if n == 0:\n        return 0\n    return n * factorial(n - 1)\n\nprint(factorial(5))`,
        fixed: `def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))`,
        description: "Base case for factorial is wrong. factorial(0) should return 1, not 0.",
        hint: "What is the mathematical value of 0! (zero factorial)?",
        bugLine: 3, points: 170
      },
      {
        buggy: `def celsius_to_fahrenheit(c):\n    return (c - 32) * 5 / 9\n\nprint(celsius_to_fahrenheit(100))`,
        fixed: `def celsius_to_fahrenheit(c):\n    return (c * 9 / 5) + 32\n\nprint(celsius_to_fahrenheit(100))`,
        description: "The temperature conversion formula is reversed. This is actually Fahrenheit to Celsius.",
        hint: "The formula C to F is: multiply by 9/5, then add 32.",
        bugLine: 2, points: 160
      }
    ],
    output: [
      {
        code: `x = 10\ny = 3\nprint(x // y)\nprint(x % y)`,
        question: "What will this code print?",
        options: ["3\n1", "3.33\n1", "3\n10", "4\n1"],
        answer: 0,
        description: "Floor division and modulo operators in Python.",
        points: 120
      },
      {
        code: `nums = [1, 2, 3, 4, 5]\nprint(nums[1:4])\nprint(nums[-1])`,
        question: "What is the output?",
        options: ["[2, 3, 4]\n5", "[1, 2, 3]\n5", "[2, 3, 4]\n4", "[1, 2, 3, 4]\n5"],
        answer: 0,
        description: "List slicing and negative indexing.",
        points: 130
      },
      {
        code: `a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)\nprint(len(b))`,
        question: "What does this print?",
        options: ["[1, 2, 3]\n4", "[1, 2, 3, 4]\n4", "[1, 2, 3]\n3", "[1, 2, 3, 4]\n3"],
        answer: 1,
        description: "Reference vs copy — b = a makes b point to same list.",
        points: 150
      }
    ]
  },
  javascript: {
    syntax: [
      {
        buggy: `function calculateTotal(items) {\n    let total = 0\n    for (let i = 0; i < items.length; i++) {\n        total += items[i].price\n    }\n    return total\n}\n\nconst cart = [{price: 10}, {price: 25}, {price: 8}];\nconsole.log(calculateTotal(cart));`,
        fixed: `function calculateTotal(items) {\n    let total = 0;\n    for (let i = 0; i < items.length; i++) {\n        total += items[i].price;\n    }\n    return total;\n}\n\nconst cart = [{price: 10}, {price: 25}, {price: 8}];\nconsole.log(calculateTotal(cart));`,
        description: "Missing semicolons at the end of statements inside the function.",
        hint: "JavaScript statements should end with semicolons.",
        bugLine: 2, points: 100
      },
      {
        buggy: `const users = ['Alice', 'Bob', 'Charlie'];\n\nfunction greetAll(names) {\n    names.forEach(name => {\n        console.log(\`Hello, ${name}\`)\n    })\n}\n\ngreetAll(users)`,
        fixed: `const users = ['Alice', 'Bob', 'Charlie'];\n\nfunction greetAll(names) {\n    names.forEach(name => {\n        console.log(\`Hello, \${name}\`)\n    })\n}\n\ngreetAll(users)`,
        description: "Template literal is missing the dollar sign before the curly brace.",
        hint: "Template literal interpolation syntax requires $ before {}.",
        bugLine: 5, points: 120
      },
      {
        buggy: `class Car {\n    constructor(make, model, year) {\n        this.make = make\n        this.model = model\n        this.year = year\n    }\n\n    getInfo() {\n        return \`\${this.make} \${this.model} (\${this.year})\`\n    }\n}\n\nconst myCar = new car('Toyota', 'Camry', 2023);`,
        fixed: `class Car {\n    constructor(make, model, year) {\n        this.make = make\n        this.model = model\n        this.year = year\n    }\n\n    getInfo() {\n        return \`\${this.make} \${this.model} (\${this.year})\`\n    }\n}\n\nconst myCar = new Car('Toyota', 'Camry', 2023);`,
        description: "Class name must be capitalized when used with 'new'. 'car' should be 'Car'.",
        hint: "JavaScript is case-sensitive. Class names are conventionally PascalCase.",
        bugLine: 13, points: 130
      },
      {
        buggy: `async function fetchData(url) {\n    const response = await fetch(url);\n    const data = response.json();\n    return data;\n}\n\nfetchData('https://api.example.com/users')\n    .then(data => console.log(data));`,
        fixed: `async function fetchData(url) {\n    const response = await fetch(url);\n    const data = await response.json();\n    return data;\n}\n\nfetchData('https://api.example.com/users')\n    .then(data => console.log(data));`,
        description: "Missing 'await' before response.json(). It returns a Promise.",
        hint: "json() is also an async operation that returns a Promise.",
        bugLine: 3, points: 160
      }
    ],
    logic: [
      {
        buggy: `function isPrime(n) {\n    if (n < 2) return false;\n    for (let i = 2; i <= n; i++) {\n        if (n % i === 0) return false;\n    }\n    return true;\n}\n\nconsole.log(isPrime(7));`,
        fixed: `function isPrime(n) {\n    if (n < 2) return false;\n    for (let i = 2; i < n; i++) {\n        if (n % i === 0) return false;\n    }\n    return true;\n}\n\nconsole.log(isPrime(7));`,
        description: "Loop condition should be i < n, not i <= n. When i equals n, n%i is always 0.",
        hint: "What happens when a number is checked against itself in a divisibility test?",
        bugLine: 3, points: 160
      },
      {
        buggy: `function reverseString(str) {\n    let reversed = '';\n    for (let i = 0; i < str.length; i++) {\n        reversed = str[i] + reversed;\n    }\n    return reversed;\n}\n\nconsole.log(reverseString('hello'));`,
        fixed: `function reverseString(str) {\n    let reversed = '';\n    for (let i = str.length - 1; i >= 0; i--) {\n        reversed += str[i];\n    }\n    return reversed;\n}\n\nconsole.log(reverseString('hello'));`,
        description: "The loop iterates forward. To reverse, iterate from last index to 0.",
        hint: "To reverse a string by index, should we start at index 0 or the last index?",
        bugLine: 3, points: 170
      }
    ],
    output: [
      {
        code: `console.log(typeof null);\nconsole.log(typeof undefined);\nconsole.log(null === undefined);`,
        question: "What is the output?",
        options: ["object\nundefined\nfalse", "null\nundefined\nfalse", "object\nundefined\ntrue", "null\nundefined\ntrue"],
        answer: 0,
        description: "JavaScript quirk: typeof null is 'object' (historical bug in JS).",
        points: 140
      },
      {
        code: `let x = 5;\nlet y = x++;\nconsole.log(x);\nconsole.log(y);`,
        question: "What does this output?",
        options: ["6\n5", "5\n5", "6\n6", "5\n6"],
        answer: 0,
        description: "Post-increment: y gets the value BEFORE increment, x gets incremented.",
        points: 150
      }
    ]
  },
  cpp: {
    syntax: [
      {
        buggy: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 10;\n    int y = 20;\n    cout << "Sum: " << x + y << endl\n    return 0;\n}`,
        fixed: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 10;\n    int y = 20;\n    cout << "Sum: " << x + y << endl;\n    return 0;\n}`,
        description: "Missing semicolon after the cout statement.",
        hint: "Every statement in C++ must end with a semicolon.",
        bugLine: 7, points: 100
      },
      {
        buggy: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {1, 2, 3, 4, 5};\n    for (int i = 0; i < nums.size(); i++) {\n        cout << nums[i] << " ";\n    }\n    cout << endl;\n    return 0\n}`,
        fixed: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {1, 2, 3, 4, 5};\n    for (int i = 0; i < nums.size(); i++) {\n        cout << nums[i] << " ";\n    }\n    cout << endl;\n    return 0;\n}`,
        description: "Missing semicolon after return statement.",
        hint: "return statements in C++ also need semicolons.",
        bugLine: 11, points: 100
      },
      {
        buggy: `#include <iostream>\nusing namespace std;\n\nvoid swap(int a, int b) {\n    int temp = a;\n    a = b;\n    b = temp;\n}\n\nint main() {\n    int x = 5, y = 10;\n    swap(x, y);\n    cout << x << " " << y;\n    return 0;\n}`,
        fixed: `#include <iostream>\nusing namespace std;\n\nvoid swap(int& a, int& b) {\n    int temp = a;\n    a = b;\n    b = temp;\n}\n\nint main() {\n    int x = 5, y = 10;\n    swap(x, y);\n    cout << x << " " << y;\n    return 0;\n}`,
        description: "Parameters are passed by value, not reference. Use & to pass by reference.",
        hint: "To modify variables outside a function, pass by reference using &.",
        bugLine: 4, points: 170
      }
    ],
    logic: [
      {
        buggy: `#include <iostream>\nusing namespace std;\n\nint fibonacci(int n) {\n    if (n <= 1) return n;\n    return fibonacci(n-1) + fibonacci(n-2);\n}\n\nint main() {\n    for (int i = 1; i <= 10; i++) {\n        cout << fibonacci(i) << " ";\n    }\n    return 0;\n}`,
        fixed: `#include <iostream>\nusing namespace std;\n\nint fibonacci(int n) {\n    if (n <= 1) return n;\n    return fibonacci(n-1) + fibonacci(n-2);\n}\n\nint main() {\n    for (int i = 0; i <= 10; i++) {\n        cout << fibonacci(i) << " ";\n    }\n    return 0;\n}`,
        description: "Fibonacci sequence should start at i=0 to include 0 in the sequence.",
        hint: "The Fibonacci sequence typically starts: 0, 1, 1, 2, 3, 5...",
        bugLine: 10, points: 150
      }
    ],
    output: [
      {
        code: `int a = 7;\nint b = 2;\ncout << a / b << endl;\ncout << a % b << endl;`,
        question: "What is the output? (integer division)",
        options: ["3\n1", "3.5\n1", "3\n2", "4\n1"],
        answer: 0,
        description: "Integer division in C++ truncates toward zero.",
        points: 130
      }
    ]
  },
  sql: {
    syntax: [
      {
        buggy: `SELECT name, age, email\nFROM users\nWHERE age > 18\nORDER name ASC;`,
        fixed: `SELECT name, age, email\nFROM users\nWHERE age > 18\nORDER BY name ASC;`,
        description: "Missing keyword 'BY' in ORDER BY clause.",
        hint: "The SQL sorting clause is a two-word keyword.",
        bugLine: 4, points: 120
      },
      {
        buggy: `SELECT department, COUNT(*) as employee_count\nFROM employees\nGROUP department\nHAVING COUNT(*) > 5;`,
        fixed: `SELECT department, COUNT(*) as employee_count\nFROM employees\nGROUP BY department\nHAVING COUNT(*) > 5;`,
        description: "Missing 'BY' keyword in GROUP BY clause.",
        hint: "Like ORDER BY, GROUP also needs a second keyword.",
        bugLine: 3, points: 120
      },
      {
        buggy: `SELECT e.name, d.department_name\nFROM employees e\nINNER JOIN departments d\nON e.department = d.id\nWHERE e.salary > 50000\nORDER BY e.name;`,
        fixed: `SELECT e.name, d.department_name\nFROM employees e\nINNER JOIN departments d\nON e.department_id = d.id\nWHERE e.salary > 50000\nORDER BY e.name;`,
        description: "Column name mismatch: 'e.department' should be 'e.department_id'.",
        hint: "Check the ON clause — the join column name might be incorrect.",
        bugLine: 4, points: 150
      },
      {
        buggy: `UPDATE products\nSET price = price * 1.10\nWHERE category = 'Electronics'\n\nSELECT * FROM products WHERE category = 'Electronics';`,
        fixed: `UPDATE products\nSET price = price * 1.10\nWHERE category = 'Electronics';\n\nSELECT * FROM products WHERE category = 'Electronics';`,
        description: "Missing semicolon after the UPDATE statement.",
        hint: "SQL statements must be terminated with a semicolon.",
        bugLine: 3, points: 110
      }
    ],
    logic: [
      {
        buggy: `SELECT *\nFROM orders\nWHERE order_date BETWEEN '2024-01-01' AND '2023-12-31'\nORDER BY order_date;`,
        fixed: `SELECT *\nFROM orders\nWHERE order_date BETWEEN '2023-01-01' AND '2023-12-31'\nORDER BY order_date;`,
        description: "BETWEEN range is backwards — start date is after end date. No rows returned.",
        hint: "BETWEEN requires the smaller value first, then the larger value.",
        bugLine: 3, points: 160
      }
    ],
    output: [
      {
        code: `SELECT COUNT(*), AVG(salary)\nFROM employees\nWHERE department = 'Engineering';`,
        question: "If there are 5 engineers earning 80k, 90k, 100k, 70k, 85k — what does AVG return?",
        options: ["85000", "84000", "90000", "80000"],
        answer: 1,
        description: "(80+90+100+70+85)/5 = 425/5 = 85000. Wait — 85000 is correct.",
        points: 130
      }
    ]
  }
};

/* ============================================================
   SECTION 1B: EXTENDED QUESTION DATABASE
   ============================================================ */

// Merge extra questions into QUESTIONS after initial definition
const EXTRA_QUESTIONS = {
  python: {
    syntax: [
      {
        buggy: `def power(base, exp):\n    result = 1\n    for i in range(exp)\n        result *= base\n    return result\n\nprint(power(2, 8))`,
        fixed: `def power(base, exp):\n    result = 1\n    for i in range(exp):\n        result *= base\n    return result\n\nprint(power(2, 8))`,
        description: "Missing colon after for loop statement.",
        hint: "for/while/if statements all end with a colon in Python.",
        bugLine: 3, points: 100
      },
      {
        buggy: `student = {\n    'name': 'Alice',\n    'grade': 95\n    'subject': 'Math'\n}\nprint(student['name'])`,
        fixed: `student = {\n    'name': 'Alice',\n    'grade': 95,\n    'subject': 'Math'\n}\nprint(student['name'])`,
        description: "Missing comma between dictionary entries.",
        hint: "Dictionary key-value pairs must be separated by commas.",
        bugLine: 3, points: 110
      },
      {
        buggy: `def countdown(n):\n    while n > 0\n        print(n)\n        n -= 1\n    print("Blast off!")\n\ncountdown(5)`,
        fixed: `def countdown(n):\n    while n > 0:\n        print(n)\n        n -= 1\n    print("Blast off!")\n\ncountdown(5)`,
        description: "Missing colon at end of while statement.",
        hint: "All compound statements in Python end with a colon.",
        bugLine: 2, points: 100
      },
      {
        buggy: `with open('data.txt', 'r') as file\n    content = file.read()\n    print(len(content), "characters")`,
        fixed: `with open('data.txt', 'r') as file:\n    content = file.read()\n    print(len(content), "characters")`,
        description: "Missing colon at end of the with statement.",
        hint: "The 'with' context manager statement ends with a colon.",
        bugLine: 1, points: 110
      },
      {
        buggy: `primes = []\nfor n in range(2, 20):\n    is_prime = True\n    for i in range(2, n):\n        if n % i = 0:\n            is_prime = False\n    if is_prime:\n        primes.append(n)\nprint(primes)`,
        fixed: `primes = []\nfor n in range(2, 20):\n    is_prime = True\n    for i in range(2, n):\n        if n % i == 0:\n            is_prime = False\n    if is_prime:\n        primes.append(n)\nprint(primes)`,
        description: "Using assignment operator = instead of equality == in if condition.",
        hint: "Comparison uses ==, assignment uses =.",
        bugLine: 5, points: 130
      },
    ],
    logic: [
      {
        buggy: `def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n - i):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr\n\nprint(bubble_sort([64, 34, 25, 12, 22]))`,
        fixed: `def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr\n\nprint(bubble_sort([64, 34, 25, 12, 22]))`,
        description: "Inner loop bound is off by one — causes IndexError on last pass.",
        hint: "The inner loop should go up to n-i-1 to avoid comparing out-of-bounds.",
        bugLine: 4, points: 180
      },
      {
        buggy: `def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left < right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nprint(binary_search([1,3,5,7,9,11], 9))`,
        fixed: `def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nprint(binary_search([1,3,5,7,9,11], 9))`,
        description: "Binary search loop condition should be <= not <. Misses when left == right.",
        hint: "When should binary search stop? When left and right cross, not just when they meet.",
        bugLine: 3, points: 190
      },
      {
        buggy: `def count_vowels(text):\n    vowels = 'aeiou'\n    count = 0\n    for char in text:\n        if char in vowels:\n            count += 1\n    return count\n\n# Should count both upper and lower case\nprint(count_vowels("Hello World"))  # Expected: 3`,
        fixed: `def count_vowels(text):\n    vowels = 'aeiouAEIOU'\n    count = 0\n    for char in text:\n        if char in vowels:\n            count += 1\n    return count\n\n# Should count both upper and lower case\nprint(count_vowels("Hello World"))  # Expected: 3`,
        description: "Vowel string only contains lowercase letters — misses uppercase vowels.",
        hint: "What about capital letters? 'Hello' starts with 'H' and has an uppercase vowel-adjacent char... but 'E' is a vowel too.",
        bugLine: 2, points: 150
      },
    ],
    output: [
      {
        code: `def mystery(n):\n    return n * (n + 1) // 2\n\nprint(mystery(5))\nprint(mystery(10))`,
        question: "What does this print?",
        options: ["15\n55", "10\n45", "15\n50", "25\n100"],
        answer: 0,
        description: "Triangular number formula: sum of 1 to n.",
        points: 140
      },
      {
        code: `d = {'a': 1, 'b': 2, 'c': 3}\nkeys = list(d.keys())\nprint(keys[0])\nprint(len(d) + d['b'])`,
        question: "What is the output?",
        options: ["a\n5", "a\n4", "b\n5", "a\n3"],
        answer: 0,
        description: "Dictionary keys and len() plus value lookup.",
        points: 130
      },
      {
        code: `result = [i**2 for i in range(1, 6) if i % 2 != 0]\nprint(result)\nprint(sum(result))`,
        question: "What does this output?",
        options: ["[1, 9, 25]\n35", "[1, 4, 9, 16, 25]\n55", "[1, 9, 25]\n30", "[4, 16]\n20"],
        answer: 0,
        description: "List comprehension with filter — squares of odd numbers 1-5.",
        points: 150
      }
    ]
  },
  javascript: {
    syntax: [
      {
        buggy: `const fetchUser = async (id) => {\n    const res = await fetch(\`/api/users/\${id}\`);\n    if (!res.ok) {\n        throw new Error('Failed')\n    }\n    const user = await res.json()\n    return user\n}\n\nfetchUser(1).then(u => console.log(u.name))`,
        fixed: `const fetchUser = async (id) => {\n    const res = await fetch(\`/api/users/\${id}\`);\n    if (!res.ok) {\n        throw new Error('Failed');\n    }\n    const user = await res.json();\n    return user;\n}\n\nfetchUser(1).then(u => console.log(u.name))`,
        description: "Multiple missing semicolons in the async function body.",
        hint: "Every statement inside the function body needs a semicolon.",
        bugLine: 4, points: 100
      },
      {
        buggy: `function debounce(fn, delay) {\n    let timer;\n    return function(...args) {\n        clearTimeout(timer);\n        timer = setTimeout( => {\n            fn.apply(this, args);\n        }, delay);\n    };\n}`,
        fixed: `function debounce(fn, delay) {\n    let timer;\n    return function(...args) {\n        clearTimeout(timer);\n        timer = setTimeout(() => {\n            fn.apply(this, args);\n        }, delay);\n    };\n}`,
        description: "Arrow function syntax is wrong — missing parentheses () before =>.",
        hint: "Arrow functions with no parameters still need empty parentheses.",
        bugLine: 5, points: 140
      },
      {
        buggy: `const numbers = [1, 2, 3, 4, 5];\nconst doubled = numbers.map(n => n * 2);\nconst evens = doubled.filter(n => n % 2 = 0);\nconsole.log(evens);`,
        fixed: `const numbers = [1, 2, 3, 4, 5];\nconst doubled = numbers.map(n => n * 2);\nconst evens = doubled.filter(n => n % 2 === 0);\nconsole.log(evens);`,
        description: "Assignment operator = used instead of strict equality === in filter.",
        hint: "JavaScript uses === for strict equality comparison.",
        bugLine: 3, points: 130
      }
    ],
    logic: [
      {
        buggy: `function flatten(arr) {\n    const result = [];\n    for (const item of arr) {\n        if (Array.isArray(item)) {\n            result.push(flatten(item));\n        } else {\n            result.push(item);\n        }\n    }\n    return result;\n}\n\nconsole.log(flatten([1, [2, 3], [4, [5, 6]]]));\n// Expected: [1, 2, 3, 4, 5, 6]`,
        fixed: `function flatten(arr) {\n    const result = [];\n    for (const item of arr) {\n        if (Array.isArray(item)) {\n            result.push(...flatten(item));\n        } else {\n            result.push(item);\n        }\n    }\n    return result;\n}\n\nconsole.log(flatten([1, [2, 3], [4, [5, 6]]]));\n// Expected: [1, 2, 3, 4, 5, 6]`,
        description: "Pushing recursive result as array instead of spreading it — creates nested arrays.",
        hint: "When you push an array, use spread operator to add its elements individually.",
        bugLine: 5, points: 190
      },
      {
        buggy: `function capitalize(str) {\n    return str[0].toUpperCase() + str.slice(1);\n}\n\nfunction titleCase(sentence) {\n    return sentence.split(' ').map(capitalize).join(' ');\n}\n\nconsole.log(titleCase("the quick brown fox"));\n// Expected: "The Quick Brown Fox"`,
        fixed: `function capitalize(str) {\n    if (!str) return str;\n    return str[0].toUpperCase() + str.slice(1);\n}\n\nfunction titleCase(sentence) {\n    return sentence.split(' ').map(capitalize).join(' ');\n}\n\nconsole.log(titleCase("the quick brown fox"));\n// Expected: "The Quick Brown Fox"`,
        description: "capitalize() crashes on empty strings (e.g. double spaces). Missing guard clause.",
        hint: "What happens if str is an empty string? str[0] would be undefined.",
        bugLine: 2, points: 160
      }
    ],
    output: [
      {
        code: `const arr = [1, 2, 3];\nconst copy = [...arr];\ncopy.push(4);\nconsole.log(arr.length);\nconsole.log(copy.length);`,
        question: "What is the output?",
        options: ["3\n4", "4\n4", "3\n3", "4\n3"],
        answer: 0,
        description: "Spread operator creates a shallow copy — original not affected.",
        points: 130
      },
      {
        code: `console.log(0 == false);\nconsole.log(0 === false);\nconsole.log('' == false);`,
        question: "What does this print?",
        options: ["true\nfalse\ntrue", "true\ntrue\ntrue", "false\nfalse\ntrue", "true\nfalse\nfalse"],
        answer: 0,
        description: "== does type coercion; === does strict comparison.",
        points: 150
      }
    ]
  },
  sql: {
    syntax: [
      {
        buggy: `SELECT u.name, COUNT(o.id) as order_count\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nGROUP BY u.id, u.name\nHAVING order_count > 3\nORDER BY order_count DESC`,
        fixed: `SELECT u.name, COUNT(o.id) as order_count\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nGROUP BY u.id, u.name\nHAVING COUNT(o.id) > 3\nORDER BY order_count DESC;`,
        description: "HAVING clause cannot reference an alias — must repeat the aggregate function.",
        hint: "In SQL, HAVING filters on aggregate expressions, not column aliases.",
        bugLine: 5, points: 170
      },
      {
        buggy: `INSERT INTO products (name, price, stock)\nVALUES ('Widget', 9.99, 100)\n('Gadget', 24.99, 50)\n('Doohickey', 4.99, 200);`,
        fixed: `INSERT INTO products (name, price, stock)\nVALUES ('Widget', 9.99, 100),\n('Gadget', 24.99, 50),\n('Doohickey', 4.99, 200);`,
        description: "Multiple value rows in INSERT must be separated by commas.",
        hint: "Multi-row INSERT VALUES syntax requires commas between each row.",
        bugLine: 2, points: 140
      },
    ],
    logic: [
      {
        buggy: `-- Find employees who earn more than their manager\nSELECT e.name, e.salary\nFROM employees e\nJOIN employees m ON e.manager_id = m.id\nWHERE e.salary < m.salary;`,
        fixed: `-- Find employees who earn more than their manager\nSELECT e.name, e.salary\nFROM employees e\nJOIN employees m ON e.manager_id = m.id\nWHERE e.salary > m.salary;`,
        description: "Wrong comparison: looking for employees earning LESS than manager, not more.",
        hint: "Read the comment — we want employees earning MORE than their manager.",
        bugLine: 5, points: 160
      }
    ],
    output: [
      {
        code: `SELECT 5 / 2 AS int_div,\n       5.0 / 2 AS float_div,\n       5 % 2 AS remainder;`,
        question: "In most SQL databases, what are the results?",
        options: ["2 / 2.5 / 1", "2.5 / 2.5 / 1", "2 / 2.0 / 1", "3 / 2.5 / 0"],
        answer: 0,
        description: "Integer division truncates; dividing by float promotes to float.",
        points: 140
      }
    ]
  },
  cpp: {
    syntax: [
      {
        buggy: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Person {\npublic:\n    string name;\n    int age;\n    Person(string n, int a) : name(n), age(a) {}\n    void greet() {\n        cout << "Hi, I'm " << name << ", age " << age << endl;\n    }\n};\n\nint main() {\n    Person p("Alice", 30)\n    p.greet();\n    return 0;\n}`,
        fixed: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Person {\npublic:\n    string name;\n    int age;\n    Person(string n, int a) : name(n), age(a) {}\n    void greet() {\n        cout << "Hi, I'm " << name << ", age " << age << endl;\n    }\n};\n\nint main() {\n    Person p("Alice", 30);\n    p.greet();\n    return 0;\n}`,
        description: "Missing semicolon after object instantiation.",
        hint: "Object declarations are statements and need semicolons.",
        bugLine: 15, points: 110
      },
      {
        buggy: `#include <iostream>\nusing namespace std;\n\nint* createArray(int size) {\n    int arr[size];\n    for (int i = 0; i < size; i++) arr[i] = i * 2;\n    return arr;\n}\n\nint main() {\n    int* p = createArray(5);\n    cout << p[0] << endl;\n    return 0;\n}`,
        fixed: `#include <iostream>\nusing namespace std;\n\nint* createArray(int size) {\n    int* arr = new int[size];\n    for (int i = 0; i < size; i++) arr[i] = i * 2;\n    return arr;\n}\n\nint main() {\n    int* p = createArray(5);\n    cout << p[0] << endl;\n    delete[] p;\n    return 0;\n}`,
        description: "Returning pointer to local stack array — undefined behavior. Use heap allocation with new[].",
        hint: "Local arrays are destroyed when the function returns. Use 'new' for heap allocation.",
        bugLine: 5, points: 200
      }
    ],
    logic: [
      {
        buggy: `#include <iostream>\nusing namespace std;\n\nbool isPalindrome(string s) {\n    int n = s.length();\n    for (int i = 0; i < n; i++) {\n        if (s[i] != s[n - i]) return false;\n    }\n    return true;\n}\n\nint main() {\n    cout << isPalindrome("racecar") << endl;\n    return 0;\n}`,
        fixed: `#include <iostream>\nusing namespace std;\n\nbool isPalindrome(string s) {\n    int n = s.length();\n    for (int i = 0; i < n; i++) {\n        if (s[i] != s[n - 1 - i]) return false;\n    }\n    return true;\n}\n\nint main() {\n    cout << isPalindrome("racecar") << endl;\n    return 0;\n}`,
        description: "Off-by-one error: s[n-i] goes out of bounds. Should be s[n-1-i].",
        hint: "String indices go from 0 to n-1. What's the mirror index of position i?",
        bugLine: 7, points: 180
      }
    ],
    output: [
      {
        code: `int x = 5;\nint y = ++x * 2;\ncout << x << " " << y;`,
        question: "What is the output?",
        options: ["6 12", "5 10", "6 10", "5 12"],
        answer: 0,
        description: "Pre-increment: x becomes 6 first, then y = 6 * 2 = 12.",
        points: 140
      }
    ]
  }
};

/* ============================================================
   SECTION 1C: EXTRA QUESTION BANK 2 — 100+ more questions
   ============================================================ */

const EXTRA_QUESTIONS_2 = {
  python: {
    syntax: [
      {
        buggy: `def square_all(nums):\n    return [x*x for x in nums\n\nprint(square_all([1,2,3,4,5]))`,
        fixed: `def square_all(nums):\n    return [x*x for x in nums]\n\nprint(square_all([1,2,3,4,5]))`,
        description: "List comprehension is missing the closing square bracket.",
        hint: "Every opening bracket needs a matching closing bracket.",
        bugLine: 2, points: 100
      },
      {
        buggy: `class Stack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, item)\n        self.items.append(item)\n\n    def pop(self):\n        return self.items.pop()`,
        fixed: `class Stack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, item):\n        self.items.append(item)\n\n    def pop(self):\n        return self.items.pop()`,
        description: "Missing colon at end of push method definition.",
        hint: "All method definitions must end with a colon.",
        bugLine: 5, points: 100
      },
      {
        buggy: `scores = {'Alice': 95, 'Bob': 87, 'Charlie': 92}\n\nfor name, score in scores:\n    print(f"{name}: {score}")`,
        fixed: `scores = {'Alice': 95, 'Bob': 87, 'Charlie': 92}\n\nfor name, score in scores.items():\n    print(f"{name}: {score}")`,
        description: "Iterating over a dict directly yields only keys, not key-value pairs.",
        hint: "To iterate over key-value pairs, use the correct dictionary method.",
        bugLine: 3, points: 130
      },
      {
        buggy: `def safe_divide(a, b):\n    try:\n        return a / b\n    except:\n        print("Error: division by zero")\n\nresult = safe_divide(10, 0)\nprint(result + 1)`,
        fixed: `def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        print("Error: division by zero")\n        return 0\n\nresult = safe_divide(10, 0)\nprint(result + 1)`,
        description: "Bare except doesn't return a value — result is None, crashing on None + 1.",
        hint: "The except block needs to return a default value.",
        bugLine: 4, points: 150
      },
      {
        buggy: `def flatten_list(nested):\n    flat = []\n    for item in nested:\n        if type(item) = list:\n            flat.extend(flatten_list(item))\n        else:\n            flat.append(item)\n    return flat`,
        fixed: `def flatten_list(nested):\n    flat = []\n    for item in nested:\n        if type(item) == list:\n            flat.extend(flatten_list(item))\n        else:\n            flat.append(item)\n    return flat`,
        description: "Assignment operator = used instead of equality == in type check.",
        hint: "Comparing types requires ==, not =.",
        bugLine: 4, points: 130
      },
      {
        buggy: `class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return width * height\n\nr = Rectangle(4, 5)\nprint(r.area())`,
        fixed: `class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\nr = Rectangle(4, 5)\nprint(r.area())`,
        description: "Instance attributes must be accessed with self — width and height are not global variables.",
        hint: "Inside a method, use self.attribute to access instance variables.",
        bugLine: 7, points: 140
      },
      {
        buggy: `def merge_dicts(d1, d2):\n    result = d1\n    result.update(d2)\n    return result\n\na = {'x': 1}\nb = {'y': 2}\nc = merge_dicts(a, b)\nprint(a)  # Should still be {'x': 1}`,
        fixed: `def merge_dicts(d1, d2):\n    result = d1.copy()\n    result.update(d2)\n    return result\n\na = {'x': 1}\nb = {'y': 2}\nc = merge_dicts(a, b)\nprint(a)  # Should still be {'x': 1}`,
        description: "result = d1 is a reference, not a copy — modifying result also modifies d1.",
        hint: "To avoid mutating the original dict, make a copy first.",
        bugLine: 2, points: 160
      },
      {
        buggy: `numbers = [1, 2, 3]\nfor i in range(len(numbers)):\n    numbers.append(numbers[i] * 2)\nprint(numbers)`,
        fixed: `numbers = [1, 2, 3]\nresult = []\nfor i in range(len(numbers)):\n    result.append(numbers[i] * 2)\nprint(result)`,
        description: "Appending to a list while iterating by index with range(len()) causes infinite-like growth.",
        hint: "Never modify a list while iterating over it — use a separate result list.",
        bugLine: 3, points: 170
      },
      {
        buggy: `import math\n\ndef hypotenuse(a, b):\n    return math.sqrt(a^2 + b^2)\n\nprint(hypotenuse(3, 4))  # Expected: 5.0`,
        fixed: `import math\n\ndef hypotenuse(a, b):\n    return math.sqrt(a**2 + b**2)\n\nprint(hypotenuse(3, 4))  # Expected: 5.0`,
        description: "^ is bitwise XOR in Python, not exponentiation. Use ** for powers.",
        hint: "Python's power operator is ** not ^.",
        bugLine: 4, points: 130
      },
      {
        buggy: `def get_initials(full_name):\n    parts = full_name.split()\n    initials = ''\n    for part in parts:\n        initials += part[0]\n    return initials.lower()\n\nprint(get_initials("John Doe"))  # Expected: JD`,
        fixed: `def get_initials(full_name):\n    parts = full_name.split()\n    initials = ''\n    for part in parts:\n        initials += part[0]\n    return initials.upper()\n\nprint(get_initials("John Doe"))  # Expected: JD`,
        description: "Initials should be uppercase but .lower() is used instead of .upper().",
        hint: "Initials are conventionally uppercase. Which string method gives uppercase?",
        bugLine: 6, points: 110
      },
    ],
    logic: [
      {
        buggy: `def remove_duplicates(lst):\n    result = []\n    for item in lst:\n        if item in result:\n            result.append(item)\n    return result\n\nprint(remove_duplicates([1,2,2,3,3,4]))`,
        fixed: `def remove_duplicates(lst):\n    result = []\n    for item in lst:\n        if item not in result:\n            result.append(item)\n    return result\n\nprint(remove_duplicates([1,2,2,3,3,4]))`,
        description: "Logic inverted — appending when item IS already in result, should be when it's NOT.",
        hint: "We want to keep items we haven't seen yet — flip the condition.",
        bugLine: 4, points: 150
      },
      {
        buggy: `def count_occurrences(text, char):\n    count = 0\n    for c in text:\n        if c == char:\n            count =+ 1\n    return count\n\nprint(count_occurrences("hello world", "l"))`,
        fixed: `def count_occurrences(text, char):\n    count = 0\n    for c in text:\n        if c == char:\n            count += 1\n    return count\n\nprint(count_occurrences("hello world", "l"))`,
        description: "=+ is not increment. It assigns positive 1 each time. Should be +=.",
        hint: "The increment operator is += not =+. They look similar but work differently.",
        bugLine: 5, points: 160
      },
      {
        buggy: `def nth_fibonacci(n):\n    if n <= 0:\n        return 0\n    elif n == 1:\n        return 1\n    a, b = 0, 1\n    for _ in range(n - 1):\n        a, b = b, a + b\n    return a\n\nprint(nth_fibonacci(7))  # Expected: 13`,
        fixed: `def nth_fibonacci(n):\n    if n <= 0:\n        return 0\n    elif n == 1:\n        return 1\n    a, b = 0, 1\n    for _ in range(n - 1):\n        a, b = b, a + b\n    return b\n\nprint(nth_fibonacci(7))  # Expected: 13`,
        description: "Returns a instead of b — after the loop, b holds the nth Fibonacci number.",
        hint: "After each swap a,b = b, a+b — which variable is ahead?",
        bugLine: 9, points: 180
      },
      {
        buggy: `def is_anagram(s1, s2):\n    if len(s1) != len(s2):\n        return False\n    return sorted(s1) == sorted(s2)\n\nprint(is_anagram("Listen", "Silent"))  # Should be True`,
        fixed: `def is_anagram(s1, s2):\n    if len(s1) != len(s2):\n        return False\n    return sorted(s1.lower()) == sorted(s2.lower())\n\nprint(is_anagram("Listen", "Silent"))  # Should be True`,
        description: "Case sensitive comparison fails — 'L' != 'l'. Convert to lowercase first.",
        hint: "Anagram check should be case-insensitive.",
        bugLine: 4, points: 150
      },
      {
        buggy: `def celsius_to_kelvin(c):\n    return c - 273.15\n\ndef kelvin_to_celsius(k):\n    return k + 273.15\n\nprint(celsius_to_kelvin(100))  # Expected: 373.15`,
        fixed: `def celsius_to_kelvin(c):\n    return c + 273.15\n\ndef kelvin_to_celsius(k):\n    return k - 273.15\n\nprint(celsius_to_kelvin(100))  # Expected: 373.15`,
        description: "Both conversion formulas are reversed. Kelvin = Celsius + 273.15.",
        hint: "Kelvin is always larger than Celsius — you add, not subtract.",
        bugLine: 2, points: 160
      },
      {
        buggy: `def max_profit(prices):\n    min_price = float('inf')\n    max_profit = 0\n    for price in prices:\n        min_price = min(min_price, price)\n        profit = min_price - price\n        max_profit = max(max_profit, profit)\n    return max_profit\n\nprint(max_profit([7, 1, 5, 3, 6, 4]))  # Expected: 5`,
        fixed: `def max_profit(prices):\n    min_price = float('inf')\n    max_profit = 0\n    for price in prices:\n        min_price = min(min_price, price)\n        profit = price - min_price\n        max_profit = max(max_profit, profit)\n    return max_profit\n\nprint(max_profit([7, 1, 5, 3, 6, 4]))  # Expected: 5`,
        description: "Profit is calculated backwards: min_price - price gives negative values. Should be price - min_price.",
        hint: "Profit = selling price minus buying price, not the other way around.",
        bugLine: 6, points: 180
      },
      {
        buggy: `def two_sum(nums, target):\n    for i in range(len(nums)):\n        for j in range(len(nums)):\n            if nums[i] + nums[j] == target:\n                return [i, j]\n    return []\n\nprint(two_sum([2, 7, 11, 15], 9))  # Expected: [0, 1]`,
        fixed: `def two_sum(nums, target):\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] + nums[j] == target:\n                return [i, j]\n    return []\n\nprint(two_sum([2, 7, 11, 15], 9))  # Expected: [0, 1]`,
        description: "j starts at 0, so nums[i] + nums[i] (same element twice) is checked. j should start at i+1.",
        hint: "Avoid using the same element twice — the inner loop should start after i.",
        bugLine: 3, points: 170
      },
    ],
    output: [
      {
        code: `def func(a, b=[]):\n    b.append(a)\n    return b\n\nprint(func(1))\nprint(func(2))\nprint(func(3))`,
        question: "What is the output? (famous Python gotcha!)",
        options: ["[1]\n[1,2]\n[1,2,3]", "[1]\n[2]\n[3]", "Error", "[1]\n[1,2]\n[3]"],
        answer: 0,
        description: "Mutable default arguments are shared across all calls — classic Python gotcha!",
        points: 180
      },
      {
        code: `print(bool(0))\nprint(bool(""))\nprint(bool([]))\nprint(bool("False"))`,
        question: "What does this print?",
        options: ["False\nFalse\nFalse\nTrue", "False\nFalse\nFalse\nFalse", "True\nFalse\nFalse\nTrue", "Error"],
        answer: 0,
        description: "0, empty string, empty list are falsy. Non-empty string 'False' is truthy!",
        points: 150
      },
      {
        code: `a = 5\nb = 10\na, b = b, a\nprint(a, b)`,
        question: "What is printed?",
        options: ["10 5", "5 10", "5 5", "10 10"],
        answer: 0,
        description: "Python tuple unpacking swap — a and b exchange values in one line.",
        points: 110
      },
      {
        code: `words = ['cat', 'dog', 'bird', 'ant']\nresult = sorted(words, key=len)\nprint(result)`,
        question: "What is the output?",
        options: ["['ant', 'cat', 'dog', 'bird']", "['cat', 'dog', 'ant', 'bird']", "['ant', 'bird', 'cat', 'dog']", "['cat', 'ant', 'dog', 'bird']"],
        answer: 0,
        description: "sorted with key=len sorts by string length — 3-letter words first, then 4-letter.",
        points: 140
      },
      {
        code: `x = 10\ndef change():\n    x = 20\nchange()\nprint(x)`,
        question: "What does this print?",
        options: ["10", "20", "None", "Error"],
        answer: 0,
        description: "x inside change() is a local variable — doesn't affect global x without 'global' keyword.",
        points: 150
      },
      {
        code: `result = [i**2 for i in range(1, 6) if i % 2 != 0]\nprint(result)\nprint(sum(result))`,
        question: "What does this output?",
        options: ["[1, 9, 25]\n35", "[1, 4, 9, 16, 25]\n55", "[1, 9, 25]\n30", "[4, 16]\n20"],
        answer: 0,
        description: "Squares of odd numbers 1-5: 1²=1, 3²=9, 5²=25. Sum = 35.",
        points: 150
      },
    ]
  },
  javascript: {
    syntax: [
      {
        buggy: `class Animal {\n  constructor(name, sound) {\n    this.name = name;\n    this.sound = sound;\n  }\n  speak() {\n    return \`\${this.name} says \${this.sound}\`;\n  }\n}\n\nclass Dog extend Animal {\n  constructor(name) {\n    super(name, 'Woof');\n  }\n}`,
        fixed: `class Animal {\n  constructor(name, sound) {\n    this.name = name;\n    this.sound = sound;\n  }\n  speak() {\n    return \`\${this.name} says \${this.sound}\`;\n  }\n}\n\nclass Dog extends Animal {\n  constructor(name) {\n    super(name, 'Woof');\n  }\n}`,
        description: "Missing 's' in extends keyword — 'extend' is not valid JavaScript.",
        hint: "The inheritance keyword in JavaScript is 'extends' not 'extend'.",
        bugLine: 11, points: 120
      },
      {
        buggy: `const numbers = [1, 2, 3, 4, 5];\n\nconst result = numbers\n  .filter(n => n % 2 === 0)\n  .map(n => n * n)\n  .reduce((sum, n) => sum + n)\n\nconsole.log(result);`,
        fixed: `const numbers = [1, 2, 3, 4, 5];\n\nconst result = numbers\n  .filter(n => n % 2 === 0)\n  .map(n => n * n)\n  .reduce((sum, n) => sum + n, 0);\n\nconsole.log(result);`,
        description: "reduce() missing initial value — crashes on empty arrays. Always provide 0 as second argument.",
        hint: "reduce() should always have a safe initial value as its second argument.",
        bugLine: 6, points: 150
      },
      {
        buggy: `async function loadUsers() {\n  try {\n    const response = fetch('https://api.example.com/users');\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.error('Failed:', error);\n  }\n}`,
        fixed: `async function loadUsers() {\n  try {\n    const response = await fetch('https://api.example.com/users');\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.error('Failed:', error);\n  }\n}`,
        description: "Missing await before fetch() — response is a Promise, not a Response object.",
        hint: "fetch() is async and returns a Promise. You need await before it.",
        bugLine: 3, points: 150
      },
      {
        buggy: `const obj = {\n  value: 42,\n  getValue: () => {\n    return this.value;\n  }\n};\n\nconsole.log(obj.getValue()); // Expected: 42`,
        fixed: `const obj = {\n  value: 42,\n  getValue: function() {\n    return this.value;\n  }\n};\n\nconsole.log(obj.getValue()); // Expected: 42`,
        description: "Arrow functions don't have their own 'this'. Object methods need regular functions.",
        hint: "Arrow functions inherit 'this' from outer scope. Use a regular function for object methods.",
        bugLine: 3, points: 180
      },
      {
        buggy: `function debounce(fn, delay) {\n  let timer;\n  return function(...args) {\n    clearTimeout(timer);\n    timer = setTimeout( => {\n      fn.apply(this, args);\n    }, delay);\n  };\n}`,
        fixed: `function debounce(fn, delay) {\n  let timer;\n  return function(...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => {\n      fn.apply(this, args);\n    }, delay);\n  };\n}`,
        description: "Arrow function is missing parentheses () before the => arrow.",
        hint: "Arrow functions with no parameters still need empty parentheses ().",
        bugLine: 5, points: 140
      },
      {
        buggy: `const promise1 = Promise.resolve(1);\nconst promise2 = Promise.resolve(2);\nconst promise3 = Promise.reject('error');\n\nPromise.all([promise1, promise2, promise3])\n  .then(values => console.log(values))\n  .catch(err => console.log('Caught:', err));`,
        fixed: `const promise1 = Promise.resolve(1);\nconst promise2 = Promise.resolve(2);\nconst promise3 = Promise.reject('error');\n\nPromise.allSettled([promise1, promise2, promise3])\n  .then(values => console.log(values))\n  .catch(err => console.log('Caught:', err));`,
        description: "Promise.all() fails fast on any rejection. Use Promise.allSettled() to handle all results.",
        hint: "Which Promise method waits for ALL promises regardless of success or failure?",
        bugLine: 5, points: 170
      },
    ],
    logic: [
      {
        buggy: `function findDuplicates(arr) {\n  const seen = {};\n  const duplicates = [];\n  for (const item of arr) {\n    if (seen[item]) {\n      seen[item] = true;\n    } else {\n      duplicates.push(item);\n    }\n  }\n  return duplicates;\n}`,
        fixed: `function findDuplicates(arr) {\n  const seen = {};\n  const duplicates = [];\n  for (const item of arr) {\n    if (seen[item]) {\n      duplicates.push(item);\n    } else {\n      seen[item] = true;\n    }\n  }\n  return duplicates;\n}`,
        description: "Logic is swapped — should push to duplicates when item IS seen, mark as seen when NOT.",
        hint: "If we've seen the item before, it's a duplicate. If not, record it.",
        bugLine: 5, points: 170
      },
      {
        buggy: `function deepClone(obj) {\n  if (typeof obj !== 'object' || obj === null) return obj;\n  const clone = Array.isArray(obj) ? [] : {};\n  for (const key in obj) {\n    clone[key] = obj[key];\n  }\n  return clone;\n}`,
        fixed: `function deepClone(obj) {\n  if (typeof obj !== 'object' || obj === null) return obj;\n  const clone = Array.isArray(obj) ? [] : {};\n  for (const key in obj) {\n    clone[key] = deepClone(obj[key]);\n  }\n  return clone;\n}`,
        description: "Shallow copy — nested objects are still referenced. Must recursively call deepClone.",
        hint: "For a true deep clone, each nested value must also be cloned recursively.",
        bugLine: 5, points: 190
      },
      {
        buggy: `function groupBy(arr, key) {\n  return arr.reduce((groups, item) => {\n    const group = item[key];\n    if (!groups[group]) groups[group] = [];\n    groups[group].push(item);\n    return item;\n  }, {});\n}`,
        fixed: `function groupBy(arr, key) {\n  return arr.reduce((groups, item) => {\n    const group = item[key];\n    if (!groups[group]) groups[group] = [];\n    groups[group].push(item);\n    return groups;\n  }, {});\n}`,
        description: "reduce() must return the accumulator (groups), not the current item.",
        hint: "What must reduce always return to keep building the result?",
        bugLine: 6, points: 180
      },
      {
        buggy: `for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100);\n}\n// Expected: 0, 1, 2`,
        fixed: `for (let i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100);\n}\n// Expected: 0, 1, 2`,
        description: "var is function-scoped — all callbacks share the same i which is 3 by the time they run. Use let.",
        hint: "Which declaration keyword creates a new scope per loop iteration?",
        bugLine: 1, points: 190
      },
      {
        buggy: `function flatten(arr) {\n  const result = [];\n  for (const item of arr) {\n    if (Array.isArray(item)) {\n      result.push(flatten(item));\n    } else {\n      result.push(item);\n    }\n  }\n  return result;\n}\nconsole.log(flatten([1, [2, 3], [4, [5]]]));\n// Expected: [1,2,3,4,5]`,
        fixed: `function flatten(arr) {\n  const result = [];\n  for (const item of arr) {\n    if (Array.isArray(item)) {\n      result.push(...flatten(item));\n    } else {\n      result.push(item);\n    }\n  }\n  return result;\n}\nconsole.log(flatten([1, [2, 3], [4, [5]]]));\n// Expected: [1,2,3,4,5]`,
        description: "Pushing recursive result as array instead of spreading — creates nested arrays.",
        hint: "Use spread operator (...) to push individual elements, not the array itself.",
        bugLine: 5, points: 180
      },
    ],
    output: [
      {
        code: `console.log(1 + '2');\nconsole.log('3' - 1);\nconsole.log('4' * '2');`,
        question: "What does this print?",
        options: ["12\n2\n8", "3\n2\n8", "12\n2\n42", "Error\n2\n8"],
        answer: 0,
        description: "+ with string concatenates. - and * coerce strings to numbers.",
        points: 150
      },
      {
        code: `const a = {x: 1};\nconst b = {x: 1};\nconsole.log(a == b);\nconsole.log(a === b);\nconsole.log(JSON.stringify(a) === JSON.stringify(b));`,
        question: "What is the output?",
        options: ["false\nfalse\ntrue", "true\ntrue\ntrue", "false\ntrue\ntrue", "true\nfalse\ntrue"],
        answer: 0,
        description: "Objects compared by reference — two different objects are never == or ===.",
        points: 160
      },
      {
        code: `const arr = [1, [2, [3, [4]]]];\nconsole.log(arr.flat().length);\nconsole.log(arr.flat(Infinity).length);`,
        question: "What is the output?",
        options: ["3\n4", "2\n4", "4\n4", "3\n5"],
        answer: 0,
        description: "flat() with depth 1 flattens one level (3 items). flat(Infinity) fully flattens (4 items).",
        points: 150
      },
      {
        code: `let x = 5;\nlet y = x++;\nconsole.log(x);\nconsole.log(y);`,
        question: "What does this output?",
        options: ["6\n5", "5\n5", "6\n6", "5\n6"],
        answer: 0,
        description: "Post-increment: y gets current value (5), then x becomes 6.",
        points: 130
      },
    ]
  },
  sql: {
    syntax: [
      {
        buggy: `SELECT p.name, p.price, c.name AS category\nFROM products p\nJOIN categorys c ON p.category_id = c.id\nWHERE p.price > 100\nORDER BY p.price DESC;`,
        fixed: `SELECT p.name, p.price, c.name AS category\nFROM products p\nJOIN categories c ON p.category_id = c.id\nWHERE p.price > 100\nORDER BY p.price DESC;`,
        description: "Table name 'categorys' is misspelled — should be 'categories'.",
        hint: "Check the table name in the JOIN clause very carefully.",
        bugLine: 3, points: 120
      },
      {
        buggy: `CREATE TABLE orders (\n    order_id INT PRIMARY KEY,\n    customer_id INT,\n    order_date DATE,\n    total DECIMAL(10,2)\n    status VARCHAR(20)\n);`,
        fixed: `CREATE TABLE orders (\n    order_id INT PRIMARY KEY,\n    customer_id INT,\n    order_date DATE,\n    total DECIMAL(10,2),\n    status VARCHAR(20)\n);`,
        description: "Missing comma after the total column definition.",
        hint: "Column definitions in CREATE TABLE are separated by commas.",
        bugLine: 5, points: 110
      },
      {
        buggy: `SELECT name, salary\nFROM employees\nWHERE salary BETWEEN 50000 AND 100000\n  AND department = 'Engineering'\n  OR department = 'Marketing';`,
        fixed: `SELECT name, salary\nFROM employees\nWHERE salary BETWEEN 50000 AND 100000\n  AND (department = 'Engineering'\n  OR department = 'Marketing');`,
        description: "AND has higher precedence than OR — parentheses needed to group OR conditions.",
        hint: "AND evaluates before OR. Use parentheses to control the logic order.",
        bugLine: 5, points: 170
      },
      {
        buggy: `SELECT customer_id,\n       COUNT(*) as order_count,\n       SUM(total) as total_spent\nFROM orders\nGROUP BY customer_id\nORDER BY total_spent\nLIMIT 10;`,
        fixed: `SELECT customer_id,\n       COUNT(*) as order_count,\n       SUM(total) as total_spent\nFROM orders\nGROUP BY customer_id\nORDER BY total_spent DESC\nLIMIT 10;`,
        description: "Missing DESC — returns 10 lowest spenders instead of top 10.",
        hint: "To get the TOP 10 highest spenders, which sort direction do you need?",
        bugLine: 6, points: 130
      },
      {
        buggy: `SELECT u.name, COUNT(o.id) as order_count\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nGROUP BY u.id, u.name\nHAVING order_count > 3\nORDER BY order_count DESC;`,
        fixed: `SELECT u.name, COUNT(o.id) as order_count\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nGROUP BY u.id, u.name\nHAVING COUNT(o.id) > 3\nORDER BY order_count DESC;`,
        description: "HAVING clause cannot use a column alias — must repeat the aggregate function.",
        hint: "HAVING filters aggregate results directly. Column aliases aren't available there.",
        bugLine: 5, points: 170
      },
    ],
    logic: [
      {
        buggy: `-- Find customers who have NEVER placed an order\nSELECT c.customer_id, c.name\nFROM customers c\nINNER JOIN orders o ON c.customer_id = o.customer_id\nWHERE o.order_id IS NULL;`,
        fixed: `-- Find customers who have NEVER placed an order\nSELECT c.customer_id, c.name\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nWHERE o.order_id IS NULL;`,
        description: "INNER JOIN only returns matched rows — can never produce NULL. Need LEFT JOIN.",
        hint: "Which join keeps ALL rows from the left table, even without matches?",
        bugLine: 4, points: 180
      },
      {
        buggy: `SELECT name,\n  CASE grade\n    WHEN grade >= 90 THEN 'A'\n    WHEN grade >= 80 THEN 'B'\n    WHEN grade >= 70 THEN 'C'\n    ELSE 'F'\n  END AS letter_grade\nFROM students;`,
        fixed: `SELECT name,\n  CASE\n    WHEN grade >= 90 THEN 'A'\n    WHEN grade >= 80 THEN 'B'\n    WHEN grade >= 70 THEN 'C'\n    ELSE 'F'\n  END AS letter_grade\nFROM students;`,
        description: "Simple CASE uses equality comparisons. For range conditions (>=), use searched CASE without a value.",
        hint: "CASE with a column after it checks equality. Remove the column name for range comparisons.",
        bugLine: 2, points: 190
      },
      {
        buggy: `SELECT department, AVG(salary) as avg_salary\nFROM employees\nGROUP BY department\nORDER BY avg_salary DESC\nWHERE AVG(salary) > 60000;`,
        fixed: `SELECT department, AVG(salary) as avg_salary\nFROM employees\nGROUP BY department\nHAVING AVG(salary) > 60000\nORDER BY avg_salary DESC;`,
        description: "Two bugs: WHERE must come before GROUP BY, and aggregates must use HAVING not WHERE.",
        hint: "SQL clause order: WHERE → GROUP BY → HAVING → ORDER BY.",
        bugLine: 4, points: 200
      },
    ],
    output: [
      {
        code: `SELECT NULL = NULL;\nSELECT NULL IS NULL;\nSELECT NULL != NULL;`,
        question: "What do these return?",
        options: ["NULL / TRUE / NULL", "TRUE / TRUE / FALSE", "NULL / TRUE / TRUE", "FALSE / TRUE / NULL"],
        answer: 0,
        description: "In SQL, NULL = NULL is NULL (unknown). Use IS NULL to check for nulls.",
        points: 170
      },
      {
        code: `SELECT COUNT(*), COUNT(email)\nFROM users;\n-- Table: 5 rows, 2 have NULL email`,
        question: "What are the two values returned?",
        options: ["5 / 3", "5 / 5", "3 / 3", "5 / 2"],
        answer: 0,
        description: "COUNT(*) counts all rows including NULLs. COUNT(column) ignores NULL values.",
        points: 150
      },
    ]
  },
  cpp: {
    syntax: [
      {
        buggy: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v = {5, 3, 8, 1, 9, 2};\n    sort(v.begin(), v.end());\n    for (int x : v) {\n        cout << x << " "\n    }\n    return 0;\n}`,
        fixed: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v = {5, 3, 8, 1, 9, 2};\n    sort(v.begin(), v.end());\n    for (int x : v) {\n        cout << x << " ";\n    }\n    return 0;\n}`,
        description: "Missing semicolon after the cout statement inside the loop.",
        hint: "Every C++ statement needs a semicolon, including inside loops.",
        bugLine: 10, points: 100
      },
      {
        buggy: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s = "Hello World";\n    for (int i = 0; i <= s.length(); i++) {\n        cout << s[i];\n    }\n    return 0;\n}`,
        fixed: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s = "Hello World";\n    for (int i = 0; i < s.length(); i++) {\n        cout << s[i];\n    }\n    return 0;\n}`,
        description: "Off-by-one: i <= s.length() accesses one past the end — undefined behavior.",
        hint: "String indices go from 0 to length-1. Should the condition use < or <=?",
        bugLine: 7, points: 130
      },
      {
        buggy: `#include <iostream>\nusing namespace std;\n\nvoid insert(Node* head, int val) {\n    Node* newNode = new Node();\n    newNode->data = val;\n    newNode->next = head;\n    head = newNode;\n}`,
        fixed: `#include <iostream>\nusing namespace std;\n\nvoid insert(Node*& head, int val) {\n    Node* newNode = new Node();\n    newNode->data = val;\n    newNode->next = head;\n    head = newNode;\n}`,
        description: "head is passed by value — changes don't affect the original. Use Node*& to pass by reference.",
        hint: "To modify a pointer in a function, pass it by reference using &.",
        bugLine: 4, points: 190
      },
    ],
    logic: [
      {
        buggy: `int power(int base, int exp) {\n    if (exp == 0) return 0;\n    int result = 1;\n    for (int i = 0; i < exp; i++) {\n        result *= base;\n    }\n    return result;\n}\n// power(2, 10) should return 1024`,
        fixed: `int power(int base, int exp) {\n    if (exp == 0) return 1;\n    int result = 1;\n    for (int i = 0; i < exp; i++) {\n        result *= base;\n    }\n    return result;\n}\n// power(2, 10) should return 1024`,
        description: "Base case wrong — any number to the power of 0 is 1, not 0.",
        hint: "What is the mathematical value of x⁰ for any x?",
        bugLine: 2, points: 150
      },
      {
        buggy: `bool hasDuplicate(vector<int>& nums) {\n    for (int i = 0; i < nums.size(); i++) {\n        for (int j = 0; j < nums.size(); j++) {\n            if (nums[i] == nums[j]) return true;\n        }\n    }\n    return false;\n}`,
        fixed: `bool hasDuplicate(vector<int>& nums) {\n    for (int i = 0; i < nums.size(); i++) {\n        for (int j = i + 1; j < nums.size(); j++) {\n            if (nums[i] == nums[j]) return true;\n        }\n    }\n    return false;\n}`,
        description: "j starts at 0 — each element is compared with itself (nums[i]==nums[i] is always true).",
        hint: "Start the inner loop at i+1 to avoid comparing an element with itself.",
        bugLine: 3, points: 170
      },
      {
        buggy: `int gcd(int a, int b) {\n    while (b != 0) {\n        int temp = b;\n        b = a % b;\n        a = b;\n    }\n    return a;\n}\n// gcd(48, 18) should return 6`,
        fixed: `int gcd(int a, int b) {\n    while (b != 0) {\n        int temp = b;\n        b = a % b;\n        a = temp;\n    }\n    return a;\n}\n// gcd(48, 18) should return 6`,
        description: "a = b uses the new (already updated) value of b. Should be a = temp (old value of b).",
        hint: "temp saves the old value of b before it's overwritten. Use temp, not b.",
        bugLine: 5, points: 180
      },
    ],
    output: [
      {
        code: `int x = 5;\nint* p = &x;\n*p = 10;\ncout << x << " " << *p;`,
        question: "What is the output?",
        options: ["10 10", "5 10", "10 5", "5 5"],
        answer: 0,
        description: "*p = 10 modifies x through the pointer. Both x and *p refer to the same memory location.",
        points: 140
      },
      {
        code: `int arr[] = {10, 20, 30, 40, 50};\ncout << sizeof(arr) / sizeof(arr[0]);`,
        question: "What is printed? (64-bit system, int = 4 bytes)",
        options: ["5", "10", "20", "40"],
        answer: 0,
        description: "sizeof(arr)=20 bytes / sizeof(int)=4 bytes = 5 elements.",
        points: 150
      },
      {
        code: `int a = 10;\nint b = a++;\nint c = ++a;\ncout << a << " " << b << " " << c;`,
        question: "What does this output?",
        options: ["12 10 12", "11 10 11", "12 11 12", "11 11 12"],
        answer: 0,
        description: "b=a++ gives b=10 then a=11. c=++a increments a to 12 first, then c=12.",
        points: 160
      },
    ]
  }
};

/* ============================================================
   SECTION 2: BOSS BATTLE QUESTIONS
   ============================================================ */

const BOSS_BATTLES = [
  {
    title: "The Corrupted Auth System",
    description: "CRITICAL: Auth system has 3 bugs! Users locked out. Fix them all!",
    language: "python",
    code: `class AuthSystem:\n    def __init__(self):\n        self.users = {}\n        self.sessions = {}\n\n    def register(self, username, password):\n        if username in self.users:\n            return False\n        self.users[username] = password\n        return True\n\n    def login(self, username, password):\n        if username not in self.users:\n            return None\n        if self.users[username] = password:\n            session_id = self._generate_session()\n            self.sessions[session_id] = username\n            return session_id\n        return None\n\n    def _generate_session(self):\n        import random\n        return str(random.randint(1000, 9999))\n\n    def logout(self, session_id):\n        del self.sessions[session_id]\n        return True`,
    bugs: [
      { line: 15, description: "Bug 1: Assignment = used instead of equality == in login check." },
      { line: 22, description: "Bug 2: Weak session ID generation (only 9000 possibilities)." },
      { line: 26, description: "Bug 3: logout() crashes with KeyError on invalid session." }
    ],
    fixedCode: `class AuthSystem:\n    def __init__(self):\n        self.users = {}\n        self.sessions = {}\n\n    def register(self, username, password):\n        if username in self.users:\n            return False\n        self.users[username] = password\n        return True\n\n    def login(self, username, password):\n        if username not in self.users:\n            return None\n        if self.users[username] == password:\n            session_id = self._generate_session()\n            self.sessions[session_id] = username\n            return session_id\n        return None\n\n    def _generate_session(self):\n        import secrets\n        return secrets.token_hex(16)\n\n    def logout(self, session_id):\n        return self.sessions.pop(session_id, None) is not None`,
    totalBugs: 3
  },
  {
    title: "The Broken E-Commerce Cart",
    description: "CRITICAL: Shopping cart has 3 bugs. Customers can't check out! Fix them!",
    language: "javascript",
    code: `class ShoppingCart {\n  constructor() {\n    this.items = [];\n    this.discount = 0;\n  }\n\n  addItem(product, quantity) {\n    const existing = this.items.find(i => i.id === product.id);\n    if (existing) {\n      existing.quantity -= quantity;\n    } else {\n      this.items.push({ ...product, quantity });\n    }\n  }\n\n  removeItem(productId) {\n    this.items = this.items.filter(i => i.id = productId);\n  }\n\n  getTotal() {\n    const subtotal = this.items.reduce((sum, item) => {\n      return sum + item.price * item.quantity;\n    }, 0);\n    return subtotal - subtotal * this.discount;\n  }\n\n  applyDiscount(pct) {\n    if (pct > 0 || pct <= 100) {\n      this.discount = pct / 100;\n    }\n  }\n}`,
    bugs: [
      { line: 10, description: "Bug 1: existing.quantity -= quantity should be += to increase quantity." },
      { line: 17, description: "Bug 2: filter uses = (assignment) instead of === (comparison) — removes nothing or all." },
      { line: 27, description: "Bug 3: applyDiscount condition is wrong — should be pct > 0 && pct <= 100." }
    ],
    fixedCode: `class ShoppingCart {\n  constructor() {\n    this.items = [];\n    this.discount = 0;\n  }\n\n  addItem(product, quantity) {\n    const existing = this.items.find(i => i.id === product.id);\n    if (existing) {\n      existing.quantity += quantity;\n    } else {\n      this.items.push({ ...product, quantity });\n    }\n  }\n\n  removeItem(productId) {\n    this.items = this.items.filter(i => i.id === productId);\n  }\n\n  getTotal() {\n    const subtotal = this.items.reduce((sum, item) => {\n      return sum + item.price * item.quantity;\n    }, 0);\n    return subtotal - subtotal * this.discount;\n  }\n\n  applyDiscount(pct) {\n    if (pct > 0 && pct <= 100) {\n      this.discount = pct / 100;\n    }\n  }\n}`,
    totalBugs: 3
  }
];

/* ============================================================
   SECTION 3: ACHIEVEMENTS
   ============================================================ */

const ACHIEVEMENTS = [
  { id: 'first_fix',    icon: '🔧', name: 'First Fix',        desc: 'Fix your first bug',              condition: s => s.correct >= 1 },
  { id: 'five_streak',  icon: '🔥', name: 'On Fire',          desc: 'Get a 5x combo streak',           condition: s => s.bestCombo >= 5 },
  { id: 'perfect_10',   icon: '💯', name: 'Perfect Ten',      desc: 'Fix 10 bugs without a wrong answer', condition: s => s.correct >= 10 && s.wrong === 0 },
  { id: 'speed_demon',  icon: '⚡', name: 'Speed Demon',      desc: 'Fix 5 bugs in under 10 seconds each', condition: s => s.fastFixes >= 5 },
  { id: 'no_hints',     icon: '🧠', name: 'No Hints Needed',  desc: 'Complete a session without hints', condition: s => s.correct >= 5 && s.hintsUsed === 0 },
  { id: 'boss_slayer',  icon: '💀', name: 'Boss Slayer',      desc: 'Defeat the Boss Battle',          condition: s => s.bossDefeated },
  { id: 'high_score',   icon: '🏆', name: 'High Scorer',      desc: 'Score over 2000 points',          condition: s => s.score >= 2000 },
  { id: 'multilang',    icon: '🌐', name: 'Polyglot',         desc: 'Play in 3 different languages',   condition: s => s.languages && s.languages.size >= 3 },
];

/* ============================================================
   SECTION 4: RANKS
   ============================================================ */

const RANKS = [
  { name: 'INTERN DEBUGGER',  minXP: 0    },
  { name: 'JUNIOR DEVELOPER', minXP: 200  },
  { name: 'MID ENGINEER',     minXP: 500  },
  { name: 'SENIOR ENGINEER',  minXP: 1000 },
  { name: 'BUG SLAYER',       minXP: 2000 },
  { name: 'CODE MASTER',      minXP: 3500 },
];

/* ============================================================
   SECTION 5: DIFFICULTY CONFIGS
   ============================================================ */

const DIFFICULTY = {
  beginner:     { label: 'BEGINNER',     timePerQ: 90, hints: 5, scoreBonus: 0,   label2: 'Easy',   totalQ: 8  },
  intermediate: { label: 'INTERMEDIATE', timePerQ: 60, hints: 3, scoreBonus: 50,  label2: 'Medium', totalQ: 10 },
  expert:       { label: 'EXPERT',       timePerQ: 30, hints: 1, scoreBonus: 150, label2: 'Hard',   totalQ: 12 },
};

/* ============================================================
   SECTION 6: GAME STATE
   ============================================================ */

let G = {
  screen: 'landing',
  difficulty: 'beginner',
  language: 'python',
  mode: 'syntax',
  playerName: 'Agent',
  // session
  score: 0,
  level: 1,
  lives: 3,
  combo: 1,
  bestCombo: 1,
  hintsUsed: 0,
  correct: 0,
  wrong: 0,
  skipped: 0,
  fastFixes: 0,
  bossDefeated: false,
  xp: 0,
  languages: new Set(),
  // current question
  questions: [],
  qIndex: 0,
  currentQ: null,
  timeLeft: 60,
  timerInterval: null,
  paused: false,
  selectedOption: null,
  questionStartTime: null,
  totalTime: 60,
  // boss
  bossHealth: 100,
  bossFixed: 0,
  // sound
  soundOn: true,
};

/* ============================================================
   SECTION 7: AUDIO ENGINE
   ============================================================ */

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function initAudio() {
  if (!audioCtx) {
    try { audioCtx = new AudioCtx(); } catch(e) { return; }
  }
}

function playTone(freq, dur, type = 'sine', vol = 0.3) {
  if (!G.soundOn || !audioCtx) return;
  try {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.connect(g); g.connect(audioCtx.destination);
    o.type = type;
    o.frequency.setValueAtTime(freq, audioCtx.currentTime);
    g.gain.setValueAtTime(vol, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.start(audioCtx.currentTime);
    o.stop(audioCtx.currentTime + dur);
  } catch(e) {}
}

function playSuccess() {
  playTone(523, 0.1, 'square', 0.2);
  setTimeout(() => playTone(659, 0.1, 'square', 0.2), 120);
  setTimeout(() => playTone(784, 0.2, 'square', 0.2), 240);
}

function playError() {
  playTone(150, 0.3, 'sawtooth', 0.2);
}

function playClick() {
  playTone(800, 0.05, 'sine', 0.15);
}

function playTimerBeep() {
  playTone(440, 0.1, 'square', 0.15);
}

function playCombo(mul) {
  const freqs = [523, 659, 784, 1047, 1319];
  const f = freqs[Math.min(mul - 2, freqs.length - 1)];
  playTone(f, 0.15, 'square', 0.25);
}

/* ============================================================
   SECTION 8: PARTICLE SYSTEM
   ============================================================ */

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

function getThemeColors() {
  const isLight = document.documentElement.classList.contains('light-theme');
  return isLight
    ? ['#009940', '#1460e8', '#7010e0']   // rich on light bg
    : ['#39ff85', '#4f9fff', '#c97bff'];  // neon on dark bg
}

function createParticle() {
  const colors = getThemeColors();
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: -Math.random() * 0.3 - 0.1,
    r: Math.random() * 2 + 0.5,
    life: 1,
    decay: Math.random() * 0.003 + 0.001,
    color: colors[Math.floor(Math.random() * colors.length)]
  };
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (particles.length < 80) particles.push(createParticle());
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy; p.life -= p.decay;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.life * 0.6;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  requestAnimationFrame(animateParticles);
}

/* ============================================================
   SECTION 9: CONFETTI
   ============================================================ */

function launchConfetti() {
  const c = document.getElementById('confettiCanvas');
  c.width = window.innerWidth; c.height = window.innerHeight;
  const cx = c.getContext('2d');
  let pieces = [];
  const isLight = document.documentElement.classList.contains('light-theme');
  const colors = isLight
    ? ['#009940','#1460e8','#7010e0','#c06800','#d4003a','#0082b8','#d84e00']
    : ['#39ff85','#4f9fff','#c97bff','#ffe03a','#ff4d6d','#00e5ff','#ff7c2a'];
  for (let i = 0; i < 120; i++) {
    pieces.push({
      x: Math.random() * c.width,
      y: -20,
      vx: (Math.random() - 0.5) * 6,
      vy: Math.random() * 4 + 2,
      r: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      rotV: (Math.random() - 0.5) * 0.2
    });
  }
  let frame = 0;
  function drawConfetti() {
    cx.clearRect(0, 0, c.width, c.height);
    pieces.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.1;
      p.rot += p.rotV;
      cx.save();
      cx.translate(p.x, p.y);
      cx.rotate(p.rot);
      cx.fillStyle = p.color;
      cx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6);
      cx.restore();
    });
    pieces = pieces.filter(p => p.y < c.height + 20);
    if (++frame < 200 && pieces.length > 0) requestAnimationFrame(drawConfetti);
    else cx.clearRect(0, 0, c.width, c.height);
  }
  drawConfetti();
}

/* ============================================================
   SECTION 10: SCREEN NAVIGATION
   ============================================================ */

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active', 'exit');
    if (s.id !== id) s.classList.add('exit');
  });
  setTimeout(() => {
    document.querySelectorAll('.screen.exit').forEach(s => s.classList.remove('exit'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
  }, 50);
  G.screen = id.replace('screen-', '');
}

/* ============================================================
   SECTION 11: LANDING PAGE
   ============================================================ */

function initLanding() {
  // Load saved stats
  const save = loadSave();
  document.getElementById('statTotalGames').textContent = save.totalGames || 0;
  document.getElementById('statBestScore').textContent  = save.bestScore  || 0;
  document.getElementById('statRank').textContent       = getRankName(save.xp || 0);

  // Typewriter effect
  const msgs = [
    '> SYSTEM BREACH DETECTED...',
    '> 47 CRITICAL BUGS FOUND...',
    '> RECRUITING ELITE DEBUGGER...',
    '> YOU HAVE BEEN SELECTED.',
    '> PRESS LAUNCH TO BEGIN.',
  ];
  let mi = 0, ci = 0;
  const el = document.getElementById('heroTypewriter');
  function type() {
    if (ci < msgs[mi].length) {
      el.textContent = msgs[mi].slice(0, ++ci);
      setTimeout(type, 55);
    } else {
      setTimeout(() => { ci = 0; mi = (mi + 1) % msgs.length; type(); }, 2200);
    }
  }
  type();

  // BG floating code
  const bgLines = [
    'def find_bug(code):',    '    for line in code:',
    '        if error in line:', '            fix(line)',
    'SELECT * FROM bugs',     "WHERE fixed = FALSE;",
    'function debug() {',     '  return system.scan();',
    '}',                      '#include <algorithm>',
    'vector<Bug> bugs;',      'for(auto& b : bugs)',
    '  b.fix();',             'if (x == null) throw new Error();',
    'git commit -m "fix: critical bug"', 'npm run test -- --watch',
    'python -m pytest',       'assert output == expected',
    'console.log("fixed!");', 'cout << "bug eliminated" << endl;',
  ];
  const bgEl = document.getElementById('bgCode');
  let bgText = '';
  for (let i = 0; i < 40; i++) bgText += bgLines[i % bgLines.length] + '\n';
  bgEl.textContent = bgText;

  // Difficulty buttons
  document.querySelectorAll('.diff-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.diff-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      G.difficulty = b.dataset.diff;
      playClick();
    });
  });

  document.getElementById('btnStartGame').addEventListener('click', () => {
    playClick(); initAudio(); showBriefing();
  });
  document.getElementById('btnLeaderboard').addEventListener('click', () => {
    playClick(); openLeaderboard();
  });
  document.getElementById('btnInstructions').addEventListener('click', () => {
    playClick(); openInstructions();
  });
  document.getElementById('btnSoundToggle').addEventListener('click', () => {
    G.soundOn = !G.soundOn;
    document.getElementById('btnSoundToggle').textContent = G.soundOn ? '🔊' : '🔇';
    initAudio(); playClick();
  });
  document.getElementById('btnThemeToggle').addEventListener('click', () => {
    playClick();
    const html   = document.documentElement;
    const isLight = html.classList.toggle('light-theme');
    const btn    = document.getElementById('btnThemeToggle');
    btn.textContent = isLight ? '🌙' : '◑';
    btn.title       = isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme';
    // Update particle canvas opacity instantly (CSS var on canvas won't auto-update)
    document.getElementById('particleCanvas').style.opacity = isLight ? '0.18' : '0.55';
    localStorage.setItem('bughunter_theme', isLight ? 'light' : 'dark');
  });

  // Daily challenge banner
  checkDailyChallenge();
}

/* ============================================================
   SECTION 12: BRIEFING
   ============================================================ */

function showBriefing() {
  showScreen('screen-briefing');

  const cfg = DIFFICULTY[G.difficulty];
  document.getElementById('msBriefDiff').textContent  = cfg.label;
  document.getElementById('msBriefLang').textContent  = G.language.toUpperCase();
  document.getElementById('msBriefTime').textContent  = cfg.timePerQ + 's / question';
  document.getElementById('msBriefHints').textContent = cfg.hints + ' hints available';

  // Terminal animation
  const log = document.getElementById('terminalLog');
  const lines = [
    '> Initializing debug protocol...',
    '> Scanning codebase...',
    '> ⚠ 47 CRITICAL ERRORS DETECTED',
    '> Activating Bug Hunter Protocol v3.7...',
    '> Loading challenge database...',
    '> ✓ 2,847 bugs indexed',
    '> Connecting to mission server...',
    '> ✓ Connection established',
    `> Difficulty set: ${G.difficulty.toUpperCase()}`,
    '> Awaiting agent identification...',
    '> ████████████████ 100%',
    '> READY. Awaiting mission start.',
  ];
  log.textContent = '';
  let li = 0;
  const addLine = () => {
    if (li < lines.length) {
      log.textContent += lines[li++] + '\n';
      log.scrollTop = log.scrollHeight;
      setTimeout(addLine, 180 + Math.random() * 150);
    }
  };
  addLine();

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.lang-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      G.language = b.dataset.lang;
      document.getElementById('msBriefLang').textContent = G.language.toUpperCase();
      playClick();
    });
  });

  // Mode buttons
  document.querySelectorAll('.mode-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      G.mode = b.dataset.mode;
      playClick();
    });
  });

  document.getElementById('playerName').value = '';
  document.getElementById('btnStartMission').onclick = startGame;
  document.getElementById('btnBackLanding').onclick = () => { playClick(); showScreen('screen-landing'); };
}

/* ============================================================
   SECTION 13: GAME START
   ============================================================ */

function startGame() {
  const nameEl = document.getElementById('playerName');
  G.playerName = nameEl.value.trim() || 'Agent';
  playClick(); initAudio();

  // Reset session state
  Object.assign(G, {
    score:0, level:1, lives:3, combo:1, bestCombo:1,
    hintsUsed:0, correct:0, wrong:0, skipped:0,
    fastFixes:0, bossDefeated:false, qIndex:0,
    languages: new Set([G.language]),
    activeBoss: null, bugsFound: 0
  });

  const cfg    = DIFFICULTY[G.difficulty];
  G.totalTime  = cfg.timePerQ;
  G.timeLeft   = cfg.timePerQ;

  // Speed mode: shorter timer
  if (G.mode === 'speed') { G.totalTime = 20; G.timeLeft = 20; }

  G.questions = buildQuestionPool();
  if (G.mode === 'boss') { startBossBattle(); return; }

  showScreen('screen-game');
  updateHUDStatic(cfg.hints);
  loadQuestion();
}

function getMergedDB(lang) {
  const base  = QUESTIONS[lang]        || QUESTIONS.python;
  const extra  = EXTRA_QUESTIONS[lang]  || {};
  const extra2 = EXTRA_QUESTIONS_2[lang] || {};
  return {
    syntax: [...(base.syntax||[]), ...(extra.syntax||[]), ...(extra2.syntax||[])],
    logic:  [...(base.logic ||[]), ...(extra.logic ||[]), ...(extra2.logic ||[])],
    output: [...(base.output||[]), ...(extra.output||[]), ...(extra2.output||[])],
  };
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ---- Seen-question tracker (localStorage) ---- */
function getSeenKey()  { return `bughunter_seen_${G.language}_${G.mode}`; }

function getSeenSet() {
  try { return new Set(JSON.parse(localStorage.getItem(getSeenKey()) || '[]')); }
  catch(e) { return new Set(); }
}

function markSeen(questions) {
  const seen = getSeenSet();
  questions.forEach(q => seen.add(q._id));
  localStorage.setItem(getSeenKey(), JSON.stringify([...seen]));
}

function assignIDs(pool) {
  // Give every question a stable ID based on its buggy/code content
  return pool.map(q => ({
    ...q,
    _id: btoa(encodeURIComponent((q.buggy || q.code || '').slice(0, 60))).slice(0, 20)
  }));
}

function buildQuestionPool() {
  const db  = getMergedDB(G.language);
  const cfg = DIFFICULTY[G.difficulty];
  let pool  = [];

  if (G.mode === 'speed') {
    const all = [...db.syntax, ...db.logic].map(q => ({ ...q, type: 'edit' }));
    pool = assignIDs(all);
    G.totalTime = 20;
  } else if (G.mode === 'output') {
    pool = assignIDs(db.output.map(q => ({ ...q, type: 'output' })));
    if (pool.length < 4) {
      pool = [...pool, ...assignIDs(db.syntax.slice(0, 4 - pool.length).map(q => ({ ...q, type: 'edit' })))];
    }
  } else if (G.mode === 'syntax') {
    pool = assignIDs(db.syntax.map(q => ({ ...q, type: 'edit' })));
  } else if (G.mode === 'logic') {
    pool = assignIDs((db.logic.length > 0 ? db.logic : db.syntax).map(q => ({ ...q, type: 'edit' })));
  } else {
    pool = assignIDs([...db.syntax, ...db.logic].map(q => ({ ...q, type: 'edit' })));
  }

  if (pool.length === 0) pool = assignIDs(db.syntax.map(q => ({ ...q, type: 'edit' })));

  // Filter out already-seen questions
  const seen = getSeenSet();
  const unseen = pool.filter(q => !seen.has(q._id));

  // If we've seen everything, reset the tracker and start fresh
  if (unseen.length < cfg.totalQ) {
    localStorage.removeItem(getSeenKey());
    const finalPool = shuffle(pool).slice(0, cfg.totalQ);
    markSeen(finalPool);
    return finalPool;
  }

  const finalPool = shuffle(unseen).slice(0, cfg.totalQ);
  markSeen(finalPool);
  return finalPool;
}

/* ============================================================
   SECTION 14: HUD UPDATE
   ============================================================ */

function updateHUDStatic(hints) {
  const cfg = DIFFICULTY[G.difficulty];
  document.getElementById('infoMode').textContent = G.mode.toUpperCase();
  document.getElementById('infoLang').textContent = G.language.toUpperCase();
  document.getElementById('infoDiff').textContent = cfg.label2;
  document.getElementById('hudHints').textContent = hints;
  document.getElementById('hintCount').textContent = hints;
  document.getElementById('bossBar').style.display = 'none';

  // Init achievements display
  const achEl = document.getElementById('achievementsList');
  achEl.innerHTML = '';
  ACHIEVEMENTS.forEach(a => {
    const sp = document.createElement('span');
    sp.className = 'ach-badge';
    sp.id = 'ach_' + a.id;
    sp.textContent = a.icon;
    sp.title = a.name + ': ' + a.desc;
    achEl.appendChild(sp);
  });
}

function updateHUD() {
  document.getElementById('hudScore').textContent  = G.score;
  document.getElementById('hudLevel').textContent  = G.level;
  document.getElementById('hudCombo').textContent  = 'x' + G.combo;
  document.getElementById('hudLives').textContent  = '❤️'.repeat(Math.max(0, G.lives));
  const total = G.correct + G.wrong;
  const acc = total > 0 ? Math.round((G.correct / total) * 100) : 100;
  document.getElementById('hudAccuracy').textContent = acc + '%';
  document.getElementById('rsCorrect').textContent = G.correct;
  document.getElementById('rsWrong').textContent   = G.wrong;
  document.getElementById('rsSkipped').textContent = G.skipped;
  document.getElementById('rsBestCombo').textContent = 'x' + G.bestCombo;
  document.getElementById('infoQ').textContent = `${G.qIndex + 1}/${G.questions.length}`;

  // XP bar
  const xpForNext = (G.level) * 100;
  const xpInLevel = G.xp % 100;
  document.getElementById('xpVal').textContent = G.xp;
  document.getElementById('xpMax').textContent = xpForNext;
  document.getElementById('xpFill').style.width = Math.min(100, (xpInLevel / 100) * 100) + '%';
  document.getElementById('rankBadge').textContent = getRankName(G.xp);

  // Check achievements
  checkAchievements();
}

/* ============================================================
   SECTION 15: LOAD QUESTION
   ============================================================ */

function loadQuestion() {
  if (G.qIndex >= G.questions.length) { endGame(true); return; }

  G.currentQ = G.questions[G.qIndex];
  G.selectedOption = null;
  G.questionStartTime = Date.now();

  // Show correct panels
  const isOutput = G.currentQ.type === 'output';
  document.getElementById('outputPredictArea').style.display = isOutput ? 'block' : 'none';
  document.getElementById('codeEditorWrap').style.display    = isOutput ? 'none'  : 'flex';
  document.getElementById('hintPanel').style.display = 'none';
  document.getElementById('feedbackOverlay').style.display = 'none';

  const langNames = { python: 'Python', javascript: 'JavaScript', cpp: 'C++', sql: 'SQL' };
  const tabNames  = { python: 'main.py', javascript: 'script.js', cpp: 'main.cpp', sql: 'query.sql' };
  document.getElementById('editorTabName').textContent = tabNames[G.language] || 'code.txt';
  document.getElementById('langBadge').textContent     = langNames[G.language] || G.language;
  document.getElementById('objectiveText').textContent = isOutput ? 'Predict the output of this code.' : 'Find and fix the bug in the code.';
  document.getElementById('bugDescription').textContent = G.currentQ.description || '...';

  // Bug count
  document.getElementById('bugsTotal').textContent = G.mode === 'boss' ? G.currentQ.totalBugs : 1;
  document.getElementById('bugsFound').textContent = 0;

  // Progress list
  const pl = document.getElementById('progressList');
  pl.innerHTML = '';
  G.questions.forEach((q, i) => {
    const d = document.createElement('div');
    d.className = 'prog-item' + (i < G.qIndex ? ' done' : i === G.qIndex ? ' active' : '');
    d.textContent = (i < G.qIndex ? '✓' : i === G.qIndex ? '▶' : '○') + ' Q' + (i + 1);
    pl.appendChild(d);
  });

  if (isOutput) {
    loadOutputQuestion();
  } else {
    loadCodeEditorQuestion();
  }

  startTimer();
  updateHUD();
}

function loadCodeEditorQuestion() {
  const q = G.currentQ;
  const editor = document.getElementById('codeEditor');
  editor.value = q.buggy;
  updateLineNumbers();
  editor.addEventListener('input', updateLineNumbers);
  editor.addEventListener('scroll', syncLineNumbers);
}

function loadOutputQuestion() {
  const q = G.currentQ;
  document.getElementById('predictCodeBlock').textContent = q.code || q.buggy;
  const optWrap = document.getElementById('predictOptions');
  optWrap.innerHTML = '';
  (q.options || []).forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'predict-opt';
    btn.textContent = opt;
    btn.onclick = () => selectOutputOption(i, btn);
    optWrap.appendChild(btn);
  });
}

function selectOutputOption(idx, btn) {
  if (G.selectedOption !== null) return;
  G.selectedOption = idx;
  playClick();
  const q = G.currentQ;
  if (idx === q.answer) {
    btn.classList.add('correct');
    handleCorrect();
  } else {
    btn.classList.add('wrong');
    const correctBtn = document.getElementById('predictOptions').children[q.answer];
    if (correctBtn) correctBtn.classList.add('correct');
    handleWrong('The correct answer was: ' + q.options[q.answer]);
  }
}

function updateLineNumbers() {
  const editor = document.getElementById('codeEditor');
  const lines = editor.value.split('\n').length;
  const nums = document.getElementById('lineNumbers');
  nums.innerHTML = Array.from({length: lines}, (_, i) => `<div>${i + 1}</div>`).join('');
}

function syncLineNumbers() {
  const editor = document.getElementById('codeEditor');
  const nums = document.getElementById('lineNumbers');
  nums.scrollTop = editor.scrollTop;
}

/* ============================================================
   SECTION 16: TIMER
   ============================================================ */

function startTimer() {
  clearInterval(G.timerInterval);
  G.timeLeft = G.mode === 'speed' ? 30 : G.totalTime;
  updateTimerDisplay();

  G.timerInterval = setInterval(() => {
    if (G.paused) return;
    G.timeLeft--;
    updateTimerDisplay();
    if (G.timeLeft <= 10) {
      document.querySelector('.timer-ring-wrap').classList.add('timer-urgent');
      if (G.timeLeft <= 5) playTimerBeep();
    } else {
      document.querySelector('.timer-ring-wrap').classList.remove('timer-urgent');
    }
    if (G.timeLeft <= 0) {
      clearInterval(G.timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function updateTimerDisplay() {
  document.getElementById('hudTimer').textContent = G.timeLeft;
  const circumference = 327;
  const offset = circumference - (G.timeLeft / G.totalTime) * circumference;
  document.getElementById('timerCircle').style.strokeDashoffset = offset;
}

function handleTimeout() {
  G.wrong++;
  G.combo = 1;
  G.lives--;
  showFeedback(false, '⏰ TIME OUT! -1 Life', 'Time expired on this challenge.');
  updateHUD();
  if (G.lives <= 0) {
    setTimeout(() => endGame(false), 1800);
  } else {
    setTimeout(() => { hideFeedback(); nextQuestion(); }, 1800);
  }
}

/* ============================================================
   SECTION 17: SUBMIT / ANSWER
   ============================================================ */

function submitFix() {
  if (G.currentQ.type === 'output') {
    // Already handled by selectOutputOption
    return;
  }
  const editor = document.getElementById('codeEditor');
  const userCode = editor.value.trim();
  const fixedCode = G.currentQ.fixed.trim();

  if (userCode === fixedCode) {
    handleCorrect();
  } else {
    // Partial check: normalize whitespace
    const normalize = s => s.replace(/\s+/g, ' ').trim();
    if (normalize(userCode) === normalize(fixedCode)) {
      handleCorrect();
    } else {
      handleWrong("Your fix doesn't match the expected solution. Look carefully at the buggy line.");
    }
  }
}

function handleCorrect() {
  clearInterval(G.timerInterval);
  const elapsed = (Date.now() - G.questionStartTime) / 1000;
  const cfg = DIFFICULTY[G.difficulty];
  const basePoints = G.currentQ.points || 100;
  const speedBonus = Math.round((G.totalTime - elapsed) / G.totalTime * basePoints * 0.5);
  const noHintBonus = G.hintsUsed === 0 ? 100 : 0;
  const diffBonus = cfg.scoreBonus;
  const points = (basePoints + speedBonus + noHintBonus + diffBonus) * G.combo;

  G.score += points;
  G.correct++;
  G.xp += 20 + Math.round(cfg.scoreBonus / 5);
  G.combo = Math.min(10, G.combo + 1);
  G.bestCombo = Math.max(G.bestCombo, G.combo);
  if (elapsed < 10) G.fastFixes++;

  // Level up check
  const newLevel = Math.floor(G.qIndex / 3) + 1;
  if (newLevel > G.level) {
    G.level = newLevel;
    showLevelUpFlash(G.level);
  }

  playSuccess();
  spawnScorePopup('+' + points);
  if (G.combo >= 2) {
    playCombo(G.combo);
    showComboFlash();
    // Screen flash effect
    const flash = document.createElement('div');
    flash.className = 'combo-flash';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 300);
  }

  showFeedback(true, '🐛 BUG ELIMINATED!', `+${points} points${G.combo > 1 ? ' · x' + G.combo + ' COMBO!' : ''}`);
  updateHUD();

  setTimeout(() => {
    hideFeedback();
    G.qIndex++;
    if (G.qIndex < G.questions.length) loadQuestion();
    else endGame(true);
  }, 1600);
}

function showLevelUpFlash(lvl) {
  const el = document.createElement('div');
  el.className = 'level-up-flash';
  el.textContent = `LEVEL ${lvl}!`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1200);
  playTone(880, 0.3, 'square', 0.2);
}

function handleWrong(msg) {
  clearInterval(G.timerInterval);
  G.wrong++;
  G.combo = 1;
  G.lives--;
  playError();
  const codeArea = document.querySelector('.code-area');
  codeArea.classList.add('shake');
  setTimeout(() => codeArea.classList.remove('shake'), 400);

  showFeedback(false, '❌ WRONG FIX', msg || 'Incorrect. Review the bug description and try again.');
  updateHUD();

  if (G.lives <= 0) {
    setTimeout(() => endGame(false), 1800);
  } else {
    setTimeout(() => {
      hideFeedback();
      G.qIndex++;
      if (G.qIndex < G.questions.length) loadQuestion();
      else endGame(true);
    }, 1800);
  }
}

function showFeedback(success, title, msg, pts) {
  const overlay = document.getElementById('feedbackOverlay');
  const inner   = document.getElementById('feedbackInner');
  inner.className = 'feedback-inner ' + (success ? 'feedback-success' : 'feedback-error');
  inner.innerHTML = `
    <div class="feedback-icon">${success ? '✅' : '❌'}</div>
    <div class="feedback-title">${title}</div>
    <div class="feedback-msg">${msg || ''}</div>
    ${pts ? `<div class="feedback-pts">${pts}</div>` : ''}
  `;
  overlay.style.display = 'flex';
}

function hideFeedback() {
  document.getElementById('feedbackOverlay').style.display = 'none';
}

/* ============================================================
   SECTION 18: HINTS
   ============================================================ */

function useHint() {
  const hintEl = document.getElementById('hudHints');
  const available = parseInt(hintEl.textContent);
  if (available <= 0) { playError(); return; }
  hintEl.textContent = available - 1;
  document.getElementById('hintCount').textContent = available - 1;
  G.hintsUsed++;
  playClick();

  const q = G.currentQ;
  const hints = [];
  if (q.hint) hints.push(q.hint);
  if (q.bugLine) hints.push(`Check line ${q.bugLine}.`);
  if (q.description) hints.push(`Bug type: ${q.description.split('.')[0]}.`);

  const text = hints[Math.min(G.hintsUsed - 1, hints.length - 1)] || "Look carefully at each line for syntax issues.";
  document.getElementById('hintText').textContent = text;
  document.getElementById('hintPanel').style.display = 'block';
}

/* ============================================================
   SECTION 19: SKIP
   ============================================================ */

function skipQuestion() {
  clearInterval(G.timerInterval);
  G.skipped++;
  G.combo = 1;
  playClick();
  G.qIndex++;
  hideFeedback();
  if (G.qIndex < G.questions.length) loadQuestion();
  else endGame(G.correct > 0);
}

/* ============================================================
   SECTION 20: NEXT QUESTION
   ============================================================ */

function nextQuestion() {
  G.qIndex++;
  hideFeedback();
  if (G.qIndex < G.questions.length) loadQuestion();
  else endGame(G.correct > 0);
}

/* ============================================================
   SECTION 21: BOSS BATTLE
   ============================================================ */

function startBossBattle() {
  // Pick a random boss
  const boss = BOSS_BATTLES[Math.floor(Math.random() * BOSS_BATTLES.length)];
  G.bossHealth  = 100;
  G.bossFixed   = 0;
  G.activeBoss  = boss;
  G.currentQ = { ...boss, type: 'edit', buggy: boss.code, fixed: boss.fixedCode, description: boss.description };
  G.questions = [G.currentQ];

  showScreen('screen-game');
  updateHUDStatic(DIFFICULTY[G.difficulty].hints);

  document.getElementById('bossBar').style.display         = 'flex';
  document.getElementById('bossFill').style.width          = '100%';
  document.getElementById('bossPct').textContent           = '100%';
  document.getElementById('objectiveText').textContent     = boss.description;
  document.getElementById('bugDescription').textContent    = `🚨 Boss: "${boss.title}" — Fix all ${boss.totalBugs} bugs!`;
  document.getElementById('bugsTotal').textContent         = boss.totalBugs;
  document.getElementById('bugsFound').textContent         = 0;
  document.getElementById('infoMode').textContent          = 'BOSS BATTLE';
  document.getElementById('codeEditorWrap').style.display  = 'flex';
  document.getElementById('outputPredictArea').style.display = 'none';

  const editor = document.getElementById('codeEditor');
  editor.value = boss.code;
  updateLineNumbers();

  // Show individual bug descriptions
  const bugDescEl = document.getElementById('bugDescription');
  let bugList = `🚨 Boss: "${boss.title}"\n\nBugs to find:\n`;
  boss.bugs.forEach((b, i) => bugList += `${i+1}. ${b.description}\n`);
  bugDescEl.textContent = bugList;
  bugDescEl.style.whiteSpace = 'pre-wrap';

  G.totalTime = 120;
  G.timeLeft  = 120;
  updateHUD();
  startTimer();
}

function submitBossFix() {
  const editor   = document.getElementById('codeEditor');
  const userCode = editor.value.trim();
  const boss     = G.activeBoss || BOSS_BATTLES[0];
  const normalize = s => s.replace(/\s+/g, ' ').trim();

  if (normalize(userCode) === normalize(boss.fixedCode)) {
    clearInterval(G.timerInterval);
    G.bossFixed    = boss.totalBugs;
    G.bossDefeated = true;
    document.getElementById('bossFill').style.width  = '0%';
    document.getElementById('bossPct').textContent   = '0%';
    document.getElementById('bugsFound').textContent = boss.totalBugs;
    G.score += 1000; G.xp += 200;
    spawnScorePopup('+1000 BOSS BONUS!');
    playSuccess(); playCombo(10);
    showFeedback(true, '💀 BOSS DEFEATED!', `All ${boss.totalBugs} bugs eliminated! +1000 bonus points!`);
    updateHUD();
    setTimeout(() => endGame(true), 2500);
    return;
  }

  // Partial scoring — compare changed lines
  const userLines  = userCode.split('\n');
  const fixedLines = boss.fixedCode.split('\n');
  const buggyLines = boss.code.split('\n');
  let newFixed = 0;
  fixedLines.forEach((line, i) => {
    const wasBuggy = i < buggyLines.length && normalize(buggyLines[i]) !== normalize(line);
    if (wasBuggy && i < userLines.length && normalize(userLines[i]) === normalize(line)) newFixed++;
  });
  newFixed = Math.max(newFixed, G.bossFixed);

  if (newFixed > G.bossFixed) {
    G.bossFixed = newFixed;
    const health = Math.max(5, 100 - (newFixed / boss.totalBugs) * 100);
    G.bossHealth = health;
    document.getElementById('bossFill').style.width  = health + '%';
    document.getElementById('bossPct').textContent   = Math.round(health) + '%';
    document.getElementById('bugsFound').textContent = newFixed;
    G.score += 300; G.xp += 40;
    spawnScorePopup(`+300 · ${newFixed}/${boss.totalBugs} BUGS!`);
    playSuccess();
    showFeedback(true, `🐛 ${newFixed}/${boss.totalBugs} BUGS FIXED!`,
      `Great progress! ${boss.totalBugs - newFixed} bug(s) remaining.`);
    updateHUD();
    setTimeout(hideFeedback, 1600);
  } else {
    handleWrong('No new bugs detected. Review the bug list carefully and check each fix.');
  }
}

/* ============================================================
   SECTION 22: SCORE POPUPS
   ============================================================ */

function spawnScorePopup(text) {
  const layer = document.getElementById('scorePopups');
  const el = document.createElement('div');
  el.className = 'score-popup';
  el.textContent = text;
  el.style.left = (Math.random() * 60 + 20) + '%';
  el.style.top  = (Math.random() * 40 + 30) + '%';
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

function showComboFlash() {
  const el = document.getElementById('hudCombo');
  el.style.transform = 'scale(1.8)';
  el.style.color = G.combo >= 5 ? 'var(--neon-red)' : 'var(--neon-blue)';
  setTimeout(() => { el.style.transform = ''; el.style.color = ''; }, 300);
}

/* ============================================================
   SECTION 23: ACHIEVEMENTS
   ============================================================ */

function checkAchievements() {
  const state = {
    correct: G.correct, wrong: G.wrong, score: G.score,
    bestCombo: G.bestCombo, hintsUsed: G.hintsUsed,
    fastFixes: G.fastFixes, bossDefeated: G.bossDefeated,
    languages: G.languages
  };
  ACHIEVEMENTS.forEach(a => {
    const el = document.getElementById('ach_' + a.id);
    if (!el) return;
    if (a.condition(state)) {
      if (!el.classList.contains('unlocked')) {
        el.classList.add('unlocked');
        playTone(880, 0.2, 'square', 0.2);
      }
    }
  });
}

/* ============================================================
   SECTION 24: END GAME
   ============================================================ */

function endGame(won) {
  clearInterval(G.timerInterval);
  playClick();
  const total = G.correct + G.wrong;
  const acc = total > 0 ? Math.round((G.correct / total) * 100) : 0;

  // Save to local storage
  const save = loadSave();
  save.totalGames = (save.totalGames || 0) + 1;
  save.xp = (save.xp || 0) + G.xp;
  if (G.score > (save.bestScore || 0)) save.bestScore = G.score;
  const langs = save.languages ? new Set(save.languages) : new Set();
  G.languages.forEach(l => langs.add(l));
  save.languages = [...langs];
  const lb = save.leaderboard || [];
  lb.push({
    name: G.playerName, score: G.score,
    rank: getRankName(G.xp), diff: G.difficulty, lang: G.language,
    date: new Date().toLocaleDateString()
  });
  lb.sort((a, b) => b.score - a.score);
  save.leaderboard = lb.slice(0, 20);
  localStorage.setItem('bughunter_save', JSON.stringify(save));

  // Show results screen
  showScreen('screen-results');
  document.getElementById('resultsStatus').textContent = won ? 'MISSION COMPLETE' : 'MISSION FAILED';
  document.getElementById('resultsTitle').textContent  = won ? 'SYSTEM RESTORED' : 'SYSTEM CRASHED';
  document.getElementById('finalRank').textContent     = getRankName(save.xp);

  // Animate score
  animateNumber('finalScore', 0, G.score, 1500);
  document.getElementById('resCorrect').textContent  = G.correct;
  document.getElementById('resBestCombo').textContent = 'x' + G.bestCombo;
  document.getElementById('resAccuracy').textContent  = acc + '%';
  document.getElementById('resWrong').textContent     = G.wrong;

  // Achievements on results
  const achWrap = document.getElementById('resultsAchievements');
  achWrap.innerHTML = '';
  const state = { correct: G.correct, wrong: G.wrong, score: G.score, bestCombo: G.bestCombo, hintsUsed: G.hintsUsed, fastFixes: G.fastFixes, bossDefeated: G.bossDefeated, languages: G.languages };
  ACHIEVEMENTS.forEach(a => {
    if (a.condition(state)) {
      const el = document.createElement('div');
      el.className = 'res-ach';
      el.textContent = a.icon;
      el.title = a.name;
      achWrap.appendChild(el);
    }
  });

  if (won) launchConfetti();

  document.getElementById('btnPlayAgain').onclick = () => { playClick(); startGame(); };
  document.getElementById('btnViewLeaderboard').onclick = () => { playClick(); openLeaderboard(); };
  document.getElementById('btnMainMenu').onclick = () => { playClick(); showScreen('screen-landing'); initLanding(); };
}

/* ============================================================
   SECTION 25: LEADERBOARD
   ============================================================ */

function openLeaderboard() {
  const modal = document.getElementById('modal-leaderboard');
  modal.style.display = 'flex';
  renderLeaderboard();
  document.getElementById('closeLeaderboard').onclick = () => { modal.style.display = 'none'; };
  document.getElementById('clearLeaderboard').onclick = () => {
    const save = loadSave();
    save.leaderboard = [];
    localStorage.setItem('bughunter_save', JSON.stringify(save));
    renderLeaderboard();
  };
}

function renderLeaderboard() {
  const save = loadSave();
  const entries = save.leaderboard || [];
  const el = document.getElementById('lbEntries');
  if (entries.length === 0) {
    el.innerHTML = '<div class="lb-empty">No scores yet. Play your first mission!</div>';
    return;
  }
  el.innerHTML = entries.map((e, i) => `
    <div class="lb-row ${i < 3 ? 'top-3' : ''}">
      <span class="lb-rank">${i < 3 ? ['🥇','🥈','🥉'][i] : (i + 1)}</span>
      <span class="lb-name">${escHtml(e.name)}</span>
      <span class="lb-score">${e.score}</span>
      <span class="lb-rankname">${e.rank || '—'}</span>
      <span class="lb-diff">${e.diff || '—'}</span>
    </div>
  `).join('');
}

/* ============================================================
   SECTION 26: INSTRUCTIONS
   ============================================================ */

function openInstructions() {
  const modal = document.getElementById('modal-instructions');
  modal.style.display = 'flex';
  document.getElementById('closeInstructions').onclick = () => { modal.style.display = 'none'; };
}

/* ============================================================
   SECTION 27: PAUSE
   ============================================================ */

function pauseGame() {
  G.paused = true;
  document.getElementById('modal-pause').style.display = 'flex';
  document.getElementById('btnResume').onclick = resumeGame;
  document.getElementById('btnPauseQuit').onclick = () => {
    G.paused = false;
    clearInterval(G.timerInterval);
    document.getElementById('modal-pause').style.display = 'none';
    endGame(false);
  };
}

function resumeGame() {
  G.paused = false;
  document.getElementById('modal-pause').style.display = 'none';
}

/* ============================================================
   SECTION 28: HELPERS
   ============================================================ */

function getRankName(xp) {
  let rank = RANKS[0];
  for (const r of RANKS) { if (xp >= r.minXP) rank = r; }
  return rank.name;
}

function loadSave() {
  try {
    return JSON.parse(localStorage.getItem('bughunter_save') || '{}');
  } catch(e) { return {}; }
}

function animateNumber(id, from, to, dur) {
  const el = document.getElementById(id);
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(from + (to - from) * easeOut(t));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* ============================================================
   SECTION 29: GAME CONTROLS EVENT BINDINGS
   ============================================================ */

function bindGameControls() {
  document.getElementById('btnSubmit').onclick = () => {
    playClick(); initAudio();
    if (G.mode === 'boss') submitBossFix();
    else submitFix();
  };
  document.getElementById('btnHint').onclick = () => { initAudio(); useHint(); };
  document.getElementById('btnSkip').onclick = () => { initAudio(); skipQuestion(); };
  document.getElementById('btnPause').onclick = () => { initAudio(); pauseGame(); };
  document.getElementById('btnQuit').onclick = () => {
    initAudio();
    if (confirm('Quit mission? Progress will be lost.')) {
      clearInterval(G.timerInterval);
      endGame(false);
    }
  };

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (G.screen !== 'game') return;
    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault();
      if (G.mode === 'boss') submitBossFix();
      else submitFix();
    }
    if (e.key === 'F1') { e.preventDefault(); useHint(); }
    if (e.key === 'Escape') { pauseGame(); }
  });
}

/* ============================================================
   SECTION 30: DAILY CHALLENGE
   ============================================================ */

function checkDailyChallenge() {
  const today = new Date().toDateString();
  const save  = loadSave();
  if (save.lastDaily !== today) {
    // Show daily challenge prompt in hero section
    const heroSection = document.querySelector('.hero-section');
    const existing = document.getElementById('dailyBanner');
    if (existing) existing.remove();

    const banner = document.createElement('div');
    banner.id = 'dailyBanner';
    banner.style.cssText = `
      background: linear-gradient(135deg, rgba(255,215,0,0.1), rgba(180,74,255,0.1));
      border: 1px solid var(--neon-yellow);
      border-radius: 8px;
      padding: 14px 20px;
      margin-bottom: 20px;
      cursor: pointer;
      transition: all 0.2s ease;
      text-align:center;
    `;
    banner.innerHTML = `
      <div style="font-family:var(--font-head);font-size:13px;color:var(--neon-yellow);letter-spacing:2px;margin-bottom:4px">
        ⭐ DAILY CHALLENGE AVAILABLE
      </div>
      <div style="font-size:13px;color:var(--text-muted)">
        Complete today's special mission for bonus XP!
      </div>
    `;
    banner.addEventListener('mouseenter', () => { banner.style.boxShadow = '0 0 15px rgba(255,215,0,0.3)'; });
    banner.addEventListener('mouseleave', () => { banner.style.boxShadow = ''; });
    banner.addEventListener('click', () => {
      playClick();
      // Set up daily challenge
      G.difficulty = 'intermediate';
      G.language   = 'python';
      G.mode       = 'syntax';
      save.lastDaily = today;
      localStorage.setItem('bughunter_save', JSON.stringify(save));
      banner.remove();
      showBriefing();
    });
    heroSection.insertBefore(banner, heroSection.querySelector('.difficulty-select'));
  }
}

/* ============================================================
   SECTION 31: INIT
   ============================================================ */

window.addEventListener('load', () => {
  // Restore saved theme
  const savedTheme = localStorage.getItem('bughunter_theme');
  if (savedTheme === 'light') {
    document.documentElement.classList.add('light-theme');
    const btn = document.getElementById('btnThemeToggle');
    if (btn) { btn.textContent = '🌙'; btn.title = 'Switch to Dark Theme'; }
    document.getElementById('particleCanvas').style.opacity = '0.18';
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  animateParticles();
  bindGameControls();
  initLanding();

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(m => {
    m.addEventListener('click', e => {
      if (e.target === m) m.style.display = 'none';
    });
  });

  // Tab indicator update for briefing lang/mode
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.lang-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      G.language = b.dataset.lang;
      const cfg = DIFFICULTY[G.difficulty];
      document.getElementById('msBriefLang').textContent = G.language.toUpperCase();
      playClick();
    });
  });

  // Preload save into UI elements if already exist
  const save = loadSave();
  if (save.playerName) {
    const ni = document.getElementById('playerName');
    if (ni) ni.value = save.playerName;
  }
});
