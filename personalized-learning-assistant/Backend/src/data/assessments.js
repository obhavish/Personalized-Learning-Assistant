export const cachedAssessments = {
  java: [
    {
      "question": "Which of the following is the correct way to declare the main method in a Java program?",
      "options": [
        "public static void main(String[] args)",
        "public void main(String args[])",
        "static public void main(String args)",
        "public static int main(String[] args)"
      ],
      "correctAnswer": "public static void main(String[] args)"
    },
    {
      "question": "What will be the output of the following code?\n\nint x = 5;\nint y = ++x * 2;\nSystem.out.println(y);",
      "options": ["10", "12", "14", "16"],
      "correctAnswer": "12"
    },
    {
      "question": "Which keyword is used in Java to inherit the properties and methods of a class?",
      "options": ["implements", "extends", "super", "this"],
      "correctAnswer": "extends"
    },
    {
      "question": "Given the interface:\n\ninterface Drawable {\n void draw();\n}\n\nWhich of the following class definitions correctly implements the interface?",
      "options": [
        "class Circle implements Drawable { public void draw() { /* implementation */ } }",
        "class Circle extends Drawable { public void draw() { /* implementation */ } }",
        "class Circle implements Drawable { void draw() { /* implementation */ } }",
        "class Circle extends Drawable { void draw() { /* implementation */ } }"
      ],
      "correctAnswer": "class Circle implements Drawable { public void draw() { /* implementation */ } }"
    },
    {
      "question": "What is the result of executing the following stream operation?\n\nList<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);\nint sum = numbers.stream()\n .filter(n -> n % 2 == 0)\n .mapToInt(Integer::intValue)\n .sum();\nSystem.out.println(sum);",
      "options": ["9", "10", "12", "15"],
      "correctAnswer": "10"
    },
    {
      "question": "Which of the following statements about the Java Memory Model and the 'volatile' keyword is true?",
      "options": [
        "A volatile variable guarantees atomicity for compound actions like ++.",
        "Writes to a volatile variable are immediately visible to other threads, but reads may be cached.",
        "Reads and writes to volatile variables establish a happens-before relationship, preventing reordering.",
        "Volatile can be used to replace synchronized blocks for all thread-safety scenarios."
      ],
      "correctAnswer": "Reads and writes to volatile variables establish a happens-before relationship, preventing reordering."
    }
  ],

  python: [
    {
    "question": "Which of the following statements correctly prints \"Hello, World!\" in Python?",
    "options": [
      "print(\"Hello, World!\")",
      "echo \"Hello, World!\"",
      "System.out.println(\"Hello, World!\")",
      "printf(\"Hello, World!\")"
    ],
    "correctAnswer": "print(\"Hello, World!\")"
  },
  {
    "question": "Which of these data types is mutable in Python?",
    "options": ["tuple", "string", "list", "frozenset"],
    "correctAnswer": "list"
  },
  {
    "question": "What is the result of the list comprehension [x**2 for x in range(3)]?",
    "options": ["[0, 1, 4]", "[1, 4, 9]", "[0, 1, 2]", "[0, 1, 2, 3]"],
    "correctAnswer": "[0, 1, 4]"
  },
  {
    "question": "What does list(zip([1, 2, 3], [4, 5, 6])) return?",
    "options": [
      "[(1, 4), (2, 5), (3, 6)]",
      "[1, 4, 2, 5, 3, 6]",
      "{(1, 4), (2, 5), (3, 6)}",
      "zip object"
    ],
    "correctAnswer": "[(1, 4), (2, 5), (3, 6)]"
  },
  {
    "question": "What is printed when the decorated greet() function is called?",
    "options": [
      "Before\\nHello\\nAfter",
      "Hello",
      "Before\\nAfter",
      "Error"
    ],
    "correctAnswer": "Before\\nHello\\nAfter"
  },
  {
    "question": "Which statement about Python's asyncio event loop is true?",
    "options": [
      "The event loop runs automatically in a separate thread for every program.",
      "It must be started explicitly using asyncio.run() or loop.run_until_complete().",
      "It executes coroutines in parallel across multiple OS threads automatically.",
      "It blocks all I/O while a coroutine is running."
    ],
    "correctAnswer": "It must be started explicitly using asyncio.run() or loop.run_until_complete()."
  }
  ]
};
