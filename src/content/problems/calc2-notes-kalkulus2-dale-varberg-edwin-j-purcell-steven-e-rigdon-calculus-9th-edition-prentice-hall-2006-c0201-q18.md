---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q18"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 18
question_label: "3.7 Exercise 18"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, approximate the values of $x$ that give maximum and minimum values of the function on the indicated intervals.

$$f(x) = \frac{x^3+1}{x^4+1}; \quad [-4, 4]$$

## Hint

Extreme values occur at endpoints or where $f'(x) = 0$; use Newton's Method to solve $f'(x) = 0$.

## Solution

By the quotient rule,
$$f'(x) = \frac{3x^2(x^4+1) - (x^3+1)\cdot 4x^3}{(x^4+1)^2} = \frac{-x^6 - 4x^3 + 3x^2}{(x^4+1)^2} = \frac{x^2(-x^4 - 4x + 3)}{(x^4+1)^2}.$$
Thus $f'(x) = 0$ when $x = 0$ or $x^4 + 4x - 3 = 0$. Applying Newton's Method to $g(x) = x^4 + 4x - 3$ (with $g'(x) = 4x^3 + 4$) gives the roots
$$x \approx -1.78436 \quad\text{and}\quad x \approx 0.69250.$$
Evaluating,
$$f(-4) \approx -0.24514,\quad f(-1.78436) \approx -0.42032,\quad f(0) = 1,\quad f(0.69250) \approx 1.08302,\quad f(4) \approx 0.25292.$$
So:
- maximum at $\boxed{x \approx 0.69250}$ (value $\approx 1.08302$),
- minimum at $\boxed{x \approx -1.78436}$ (value $\approx -0.42032$).
