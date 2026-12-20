---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q15"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 15
question_label: "3.7 Exercise 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Newton's Method to calculate $\sqrt[3]{6}$ to five decimal places. Hint: Solve $x^3 - 6 = 0$.

## Hint

Apply Newton's Method to $f(x) = x^3 - 6$ with a starting value near $\sqrt[3]{6}$.

## Solution

Let $f(x) = x^3 - 6$ and $f'(x) = 3x^2$. Newton's formula is
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
Since $1^3 = 1$ and $2^3 = 8$, start with $x_1 = 2$:
$$x_2 = 1.833333,\quad x_3 = 1.817264,\quad x_4 = 1.817121,\quad x_5 = 1.817121.$$
Hence $\boxed{\sqrt[3]{6} \approx 1.81712}$ to five decimal places.
