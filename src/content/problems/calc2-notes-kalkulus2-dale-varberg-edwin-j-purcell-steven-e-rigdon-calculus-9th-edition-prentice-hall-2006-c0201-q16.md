---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q16"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 16
question_label: "3.7 Exercise 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Newton's Method to calculate $\sqrt{47}$ to five decimal places.

## Hint

Apply Newton's Method to $f(x) = x^2 - 47$ with a starting value near $\sqrt{47}$.

## Solution

Let $f(x) = x^2 - 47$ and $f'(x) = 2x$. Newton's formula is
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)} = \frac{1}{2}\left(x_n + \frac{47}{x_n}\right).$$
Since $6^2 = 36$ and $7^2 = 49$, start with $x_1 = 7$:
$$x_2 = 6.857143,\quad x_3 = 6.855655,\quad x_4 = 6.855655.$$
Hence $\boxed{\sqrt{47} \approx 6.85565}$ to five decimal places.
