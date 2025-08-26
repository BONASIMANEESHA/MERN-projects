const quizData = {
    "Web Development": {
      Beginning: [
        {
          question: "What does HTML stand for?",
          options: ["HyperText Markup Language", "HighText Machine Language", "HyperTool Multi Language", "None"],
          answer: "HyperText Markup Language"
        },
        {
          question: "Which tag is used to create a link?",
          options: ["<a>", "<link>", "<href>", "<url>"],
          answer: "<a>"
        },
        {
          question: "CSS is used for?",
          options: ["Styling", "Scripting", "Database", "None"],
          answer: "Styling"
        },
        {
          question: "What is the full form of HTTP?",
          options: ["Hypertext Transfer Protocol", "Hyper Transfer Text Protocol", "Hightext Transfer Protocol", "None"],
          answer: "Hypertext Transfer Protocol"
        },
        {
          question: "Which symbol is used for IDs in CSS?",
          options: [".", "#", "*", "&"],
          answer: "#"
        }
      ],
      Medium: [
        {
          question: "Which property is used to change text color in CSS?",
          options: ["color", "text-color", "font-color", "style"],
          answer: "color"
        },
        {
          question: "What does the 'this' keyword refer to in JavaScript inside an object method?",
          options: ["The global object", "The function", "The object itself", "Undefined"],
          answer: "The object itself"
        },
        {
          question: "Which JavaScript method is used to add new elements to the end of an array?",
          options: ["push()", "add()", "append()", "insert()"],
          answer: "push()"
        },
        {
          question: "What is the default position in CSS?",
          options: ["relative", "static", "absolute", "fixed"],
          answer: "static"
        },
        {
          question: "Which HTML tag is used to define an internal style sheet?",
          options: ["<css>", "<style>", "<script>", "<link>"],
          answer: "<style>"
        }
      ],
      Advanced: [
        {
          question: "What does the 'Event Delegation' technique in JavaScript improve?",
          options: ["Memory usage", "Event handling efficiency", "Code readability", "Function execution speed"],
          answer: "Event handling efficiency"
        },
        {
          question: "Which of the following CSS properties is used to create a grid layout?",
          options: ["grid-template-columns", "flex-direction", "column-gap", "position"],
          answer: "grid-template-columns"
        },
        {
          question: "In React, what is the purpose of useEffect hook?",
          options: ["To store state", "To perform side effects in function components", "To trigger re-renders", "To manage component state"],
          answer: "To perform side effects in function components"
        },
        {
          question: "What is the default value of the position property in CSS?",
          options: ["relative", "absolute", "static", "fixed"],
          answer: "static"
        },
        {
          question: "Which of the following is a feature of ECMAScript 6 (ES6)?",
          options: ["Class syntax", "Callbacks", "Global variables", "HTML5 support"],
          answer: "Class syntax"
        }
      ]
    },
    "Java": {
      Beginning: [
        {
          question: "What does JVM stand for?",
          options: ["Java Virtual Machine", "Java Variable Machine", "Java Verified Machine", "None"],
          answer: "Java Virtual Machine"
        },
        {
          question: "Which of the following is used to define a class in Java?",
          options: ["class", "def", "function", "method"],
          answer: "class"
        },
        {
          question: "What is the default value of an integer variable in Java?",
          options: ["0", "null", "undefined", "1"],
          answer: "0"
        },
        {
          question: "Which method is used to print output in Java?",
          options: ["System.print()", "System.out.print()", "System.printout()", "out.println()"],
          answer: "System.out.print()"
        },
        {
          question: "Which keyword is used to declare a constant in Java?",
          options: ["const", "constant", "final", "static"],
          answer: "final"
        }
      ],
      Medium: [
        {
          question: "Which of the following is used to handle exceptions in Java?",
          options: ["try-catch", "catch-finally", "throw-catch", "try-throw"],
          answer: "try-catch"
        },
        {
          question: "Which access modifier allows access only within the same package?",
          options: ["public", "private", "protected", "default"],
          answer: "default"
        },
        {
          question: "Which of these is the correct way to declare an array in Java?",
          options: ["int arr[]", "int[] arr", "arr[] int", "int arr{}"],
          answer: "int[] arr"
        },
        {
          question: "What is the purpose of the 'static' keyword in Java?",
          options: ["To define class variables", "To define instance variables", "To define method variables", "To define constant variables"],
          answer: "To define class variables"
        },
        {
          question: "Which of the following is the parent class of all Java classes?",
          options: ["Object", "Class", "Java", "System"],
          answer: "Object"
        }
      ],
      Advanced: [
        {
          question: "Which of the following Java features allows multiple methods to have the same name but different parameters?",
          options: ["Method Overloading", "Method Overriding", "Constructor Overloading", "Constructor Overriding"],
          answer: "Method Overloading"
        },
        {
          question: "In Java, what is the difference between '==' and 'equals()'?",
          options: ["'==' compares references, 'equals()' compares values", "'==' compares values, 'equals()' compares references", "'==' compares object identity, 'equals()' compares object equality", "'==' compares object equality, 'equals()' compares identity"],
          answer: "'==' compares references, 'equals()' compares values"
        },
        {
          question: "What is the purpose of the 'transient' keyword in Java?",
          options: ["It prevents serialization", "It defines a constant", "It defines an instance variable", "It defines a static variable"],
          answer: "It prevents serialization"
        },
        {
          question: "Which Java collection class allows duplicate elements?",
          options: ["HashSet", "TreeSet", "LinkedHashSet", "ArrayList"],
          answer: "ArrayList"
        },
        {
          question: "Which interface does a Java class implement to allow for sorting?",
          options: ["Comparable", "Comparator", "Sortable", "Iterable"],
          answer: "Comparable"
        }
      ]
    },


    "AI/ML": {
    Beginning: [
      {
        question: "What does AI stand for?",
        options: ["Artificial Intelligence", "Automatic Interface", "Analog Input", "None"],
        answer: "Artificial Intelligence"
      },
      {
        question: "What is Machine Learning?",
        options: ["A type of AI that learns from data", "A hardware device", "A programming language", "None"],
        answer: "A type of AI that learns from data"
      },
      {
        question: "Which of the following is a common ML algorithm?",
        options: ["Linear Regression", "HTML Parser", "TCP/IP", "Redux"],
        answer: "Linear Regression"
      },
      {
        question: "Which language is popular for AI/ML development?",
        options: ["Python", "CSS", "SQL", "HTML"],
        answer: "Python"
      },
      {
        question: "Which library is commonly used in Python for ML?",
        options: ["scikit-learn", "jQuery", "Bootstrap", "Numba"],
        answer: "scikit-learn"
      }
    ],
    Medium: [
      {
        question: "What is overfitting in machine learning?",
        options: [
          "Model performs well on training data but poorly on new data",
          "Model underperforms on both training and test data",
          "Model performs well on all data",
          "None of the above"
        ],
        answer: "Model performs well on training data but poorly on new data"
      },
      {
        question: "Which of the following is a supervised learning algorithm?",
        options: ["Decision Tree", "K-Means", "Apriori", "PCA"],
        answer: "Decision Tree"
      },
      {
        question: "What does 'feature' mean in ML?",
        options: ["An input variable", "The result", "A prediction", "None"],
        answer: "An input variable"
      },
      {
        question: "Which evaluation metric is used for classification?",
        options: ["Accuracy", "MSE", "RMSE", "MAE"],
        answer: "Accuracy"
      },
      {
        question: "What is the purpose of cross-validation?",
        options: [
          "To validate model performance on different data splits",
          "To normalize data",
          "To perform feature selection",
          "To convert data to binary"
        ],
        answer: "To validate model performance on different data splits"
      }
    ],
    Advanced: [
      {
        question: "Which algorithm is used for dimensionality reduction?",
        options: ["PCA", "SVM", "Random Forest", "Naive Bayes"],
        answer: "PCA"
      },
      {
        question: "What is gradient descent used for?",
        options: [
          "To minimize a cost/loss function",
          "To store data",
          "To clean datasets",
          "To increase model complexity"
        ],
        answer: "To minimize a cost/loss function"
      },
      {
        question: "Which activation function is commonly used in deep learning?",
        options: ["ReLU", "Sigmoid", "Tanh", "All of the above"],
        answer: "All of the above"
      },
      {
        question: "What is the purpose of dropout in neural networks?",
        options: [
          "Prevent overfitting",
          "Increase training time",
          "Boost accuracy directly",
          "None of the above"
        ],
        answer: "Prevent overfitting"
      },
      {
        question: "What is backpropagation in neural networks?",
        options: [
          "Updating weights based on error",
          "Initializing weights",
          "Splitting data",
          "Compiling a model"
        ],
        answer: "Updating weights based on error"
      }
    ]
  },
  "Data Science": {
  Beginning: [
    {
      question: "What is Data Science?",
      options: [
        "A field that uses scientific methods to extract insights from data",
        "A web design technique",
        "A software development process",
        "A hardware component"
      ],
      answer: "A field that uses scientific methods to extract insights from data"
    },
    {
      question: "Which language is commonly used in Data Science?",
      options: ["Python", "HTML", "CSS", "PHP"],
      answer: "Python"
    },
    {
      question: "What is the process of cleaning data called?",
      options: ["Data Wrangling", "Data Modeling", "Data Mining", "Data Deployment"],
      answer: "Data Wrangling"
    },
    {
      question: "Which of these is a popular data visualization library in Python?",
      options: ["Matplotlib", "TensorFlow", "NumPy", "Keras"],
      answer: "Matplotlib"
    },
    {
      question: "Which of the following is a structured data format?",
      options: ["CSV", "JPEG", "MP4", "MP3"],
      answer: "CSV"
    }
  ],
  Medium: [
    {
      question: "What does EDA stand for in Data Science?",
      options: ["Exploratory Data Analysis", "Electronic Data Access", "Efficient Data Algorithm", "Extended Data Architecture"],
      answer: "Exploratory Data Analysis"
    },
    {
      question: "Which of the following is a supervised learning algorithm?",
      options: ["Logistic Regression", "K-Means Clustering", "Apriori", "PCA"],
      answer: "Logistic Regression"
    },
    {
      question: "What is the purpose of a confusion matrix?",
      options: [
        "To evaluate classification models",
        "To reduce dimensions",
        "To store large datasets",
        "To create histograms"
      ],
      answer: "To evaluate classification models"
    },
    {
      question: "Which of these is used for big data processing?",
      options: ["Apache Spark", "Scikit-learn", "Matplotlib", "Seaborn"],
      answer: "Apache Spark"
    },
    {
      question: "Which metric is commonly used for regression model evaluation?",
      options: ["Mean Squared Error (MSE)", "Accuracy", "F1 Score", "Confusion Matrix"],
      answer: "Mean Squared Error (MSE)"
    }
  ],
  Advanced: [
    {
      question: "What does the term 'dimensionality reduction' mean?",
      options: [
        "Reducing the number of input variables in a dataset",
        "Reducing the accuracy of a model",
        "Compressing image files",
        "Removing outliers from a dataset"
      ],
      answer: "Reducing the number of input variables in a dataset"
    },
    {
      question: "Which algorithm is used for association rule mining?",
      options: ["Apriori", "KNN", "Decision Tree", "SVM"],
      answer: "Apriori"
    },
    {
      question: "What is the curse of dimensionality?",
      options: [
        "When the data has too many features, making analysis difficult",
        "When there is too little data",
        "When data is corrupted",
        "When model accuracy is too high"
      ],
      answer: "When the data has too many features, making analysis difficult"
    },
    {
      question: "Which of the following methods helps avoid overfitting in models?",
      options: ["Cross-Validation", "Under-Sampling", "Scaling", "Encoding"],
      answer: "Cross-Validation"
    },
    {
      question: "Which distribution is used in hypothesis testing?",
      options: ["Normal Distribution", "Binomial Distribution", "Poisson Distribution", "All of the above"],
      answer: "All of the above"
    }
  ]
},
"React": {
  Beginning: [
    {
      question: "What is React?",
      options: [
        "A JavaScript library for building user interfaces",
        "A CSS framework",
        "A database",
        "A programming language"
      ],
      answer: "A JavaScript library for building user interfaces"
    },
    {
      question: "Who developed React?",
      options: ["Facebook", "Google", "Microsoft", "Amazon"],
      answer: "Facebook"
    },
    {
      question: "What is used to pass data to components in React?",
      options: ["Props", "State", "Methods", "Functions"],
      answer: "Props"
    },
    {
      question: "What is JSX?",
      options: [
        "JavaScript XML - a syntax extension for JavaScript",
        "A JSON file",
        "A database language",
        "A CSS preprocessor"
      ],
      answer: "JavaScript XML - a syntax extension for JavaScript"
    },
    {
      question: "Which method is used to render React elements to the DOM?",
      options: ["ReactDOM.render()", "renderComponent()", "display()", "React.render()"],
      answer: "ReactDOM.render()"
    }
  ],
  Medium: [
    {
      question: "What hook is used to handle state in functional components?",
      options: ["useState", "useEffect", "useRef", "useContext"],
      answer: "useState"
    },
    {
      question: "Which hook is used for side effects in React?",
      options: ["useEffect", "useState", "useRef", "useReducer"],
      answer: "useEffect"
    },
    {
      question: "What is the virtual DOM in React?",
      options: [
        "A lightweight copy of the actual DOM",
        "A direct manipulation of the browser DOM",
        "An API for real-time data",
        "A database schema"
      ],
      answer: "A lightweight copy of the actual DOM"
    },
    {
      question: "How do you pass a function from parent to child component?",
      options: ["Via props", "Via state", "Via Redux", "Via ref"],
      answer: "Via props"
    },
    {
      question: "Which tool is used for routing in React?",
      options: ["React Router", "Redux", "Webpack", "Jest"],
      answer: "React Router"
    }
  ],
  Advanced: [
    {
      question: "Which hook can be used for performance optimization (memoization)?",
      options: ["useMemo", "useEffect", "useContext", "useCallback"],
      answer: "useMemo"
    },
    {
      question: "What does React.memo() do?",
      options: [
        "Prevents re-rendering of a component if props haven't changed",
        "Stores data in session",
        "Handles API requests",
        "Forwards refs to child components"
      ],
      answer: "Prevents re-rendering of a component if props haven't changed"
    },
    {
      question: "What is the purpose of useReducer hook?",
      options: [
        "To manage complex state logic",
        "To trigger animations",
        "To interact with APIs",
        "To handle errors"
      ],
      answer: "To manage complex state logic"
    },
    {
      question: "What does Context API solve in React?",
      options: [
        "Props drilling problem",
        "Database querying",
        "Error boundaries",
        "DOM manipulation"
      ],
      answer: "Props drilling problem"
    },
    {
      question: "What is lazy loading in React?",
      options: [
        "Loading components only when needed",
        "Delaying state updates",
        "Slowing down the render process",
        "Compressing CSS"
      ],
      answer: "Loading components only when needed"
    }
  ]
},
"Python": {
  Beginning: [
    {
      question: "What is the correct file extension for Python files?",
      options: [".py", ".pt", ".pyt", ".python"],
      answer: ".py"
    },
    {
      question: "Which keyword is used to create a function in Python?",
      options: ["def", "function", "fun", "define"],
      answer: "def"
    },
    {
      question: "How do you insert comments in Python code?",
      options: ["# This is a comment", "// This is a comment", "/* This is a comment */", "-- This is a comment"],
      answer: "# This is a comment"
    },
    {
      question: "Which of the following is a valid variable name in Python?",
      options: ["my_var", "2var", "my-var", "my var"],
      answer: "my_var"
    },
    {
      question: "Which operator is used for exponentiation in Python?",
      options: ["**", "^", "//", "%%"],
      answer: "**"
    }
  ],
  Medium: [
    {
      question: "What will `len('Hello')` return?",
      options: ["5", "4", "6", "Error"],
      answer: "5"
    },
    {
      question: "What does the `range(3)` function return?",
      options: ["[0, 1, 2]", "[1, 2, 3]", "[0, 1, 2, 3]", "[1, 2]"],
      answer: "[0, 1, 2]"
    },
    {
      question: "Which data structure does not allow duplicate values?",
      options: ["set", "list", "tuple", "dictionary"],
      answer: "set"
    },
    {
      question: "Which keyword is used for exception handling in Python?",
      options: ["try", "catch", "error", "except"],
      answer: "try"
    },
    {
      question: "What is the output of `type([])`?",
      options: ["<class 'list'>", "<class 'tuple'>", "<class 'dict'>", "<class 'set'>"],
      answer: "<class 'list'>"
    }
  ],
  Advanced: [
    {
      question: "What is a lambda function?",
      options: [
        "An anonymous function",
        "A type of loop",
        "A Python package",
        "A data type"
      ],
      answer: "An anonymous function"
    },
    {
      question: "Which module in Python is used for regular expressions?",
      options: ["re", "regex", "pyregex", "regexp"],
      answer: "re"
    },
    {
      question: "What does the `*args` syntax do in a function definition?",
      options: [
        "Allows passing a variable number of arguments",
        "Defines a required argument",
        "Ignores any additional arguments",
        "Creates a generator"
      ],
      answer: "Allows passing a variable number of arguments"
    },
    {
      question: "What is the output of `[x for x in range(5) if x%2==0]`?",
      options: ["[0, 2, 4]", "[1, 3, 5]", "[2, 4]", "[0, 1, 2, 3, 4]"],
      answer: "[0, 2, 4]"
    },
    {
      question: "What is the purpose of the `with` statement in Python?",
      options: [
        "It ensures proper acquisition and release of resources",
        "It defines a function",
        "It imports modules",
        "It creates classes"
      ],
      answer: "It ensures proper acquisition and release of resources"
    }
  ]
}




  };
  
  
  export default quizData;
  