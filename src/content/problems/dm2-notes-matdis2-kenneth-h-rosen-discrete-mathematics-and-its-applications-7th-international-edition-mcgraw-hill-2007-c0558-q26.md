---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q26"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 26
question_label: "Exercise 26"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q26.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Show that $1/(1 - x - x^2 - x^3 - x^4 - x^5 - x^6)$ is the generating function for the number of ways that the sum $n$ can be obtained when a die is rolled repeatedly and the order of the rolls matters.

b) Use part (a) to find the number of ways to roll a total of 8 when a die is rolled repeatedly, and the order of the rolls matters. (Use of a computer algebra package is advised.)

## Hint

One roll contributes $x + x^2 + \cdots + x^6$, and a sequence of rolls is any number of such factors multiplied together.

## Solution

a) A single roll contributes $x + x^2 + \cdots + x^6$ (one term for each outcome). A sequence of rolls is a sum of one or more rolls, so
$$1 + (x + \cdots + x^6) + (x + \cdots + x^6)^2 + \cdots = \frac{1}{1 - (x + x^2 + x^3 + x^4 + x^5 + x^6)} = \frac{1}{1 - x - x^2 - x^3 - x^4 - x^5 - x^6}.$$

b) We need the coefficient of $x^8$. The number of ordered compositions of $n$ into parts $1$ through $6$ satisfies $f(n) = f(n-1) + \cdots + f(n-6)$ with $f(0) = 1$: $f(1) = 1$, $f(2) = 2$, $f(3) = 4$, $f(4) = 8$, $f(5) = 16$, $f(6) = 32$, $f(7) = 63$, and $f(8) = 63 + 32 + 16 + 8 + 4 + 2 = 125$.
