---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q404"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 4
question_label: "7.6 Exercise 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q404.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-12, evaluate the given integral.

$$\int \frac{x}{x^2-5x+6}\,dx$$

## Hint

Factor the denominator as $(x-2)(x-3)$ and use partial fractions.

## Solution

Since $x^2-5x+6 = (x-2)(x-3)$, write

$$\frac{x}{(x-2)(x-3)} = \frac{A}{x-2} + \frac{B}{x-3},$$

so that $x = A(x-3) + B(x-2)$. Setting $x = 2$ gives $2 = -A$, so $A = -2$, and setting $x = 3$ gives $3 = B$.

$$\int \frac{x}{x^2-5x+6}\,dx = \int \left(\frac{3}{x-3} - \frac{2}{x-2}\right)dx = \boxed{3\ln|x-3| - 2\ln|x-2| + C}$$
