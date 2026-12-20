---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 39
question_label: "4.3 Exercise 39"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $F(x) = \int_0^x (t^4 + 1)\,dt$.

(a) Find $F(0)$.

(b) Let $y = F(x)$. Apply the First Fundamental Theorem of Calculus to obtain $dy/dx = F'(x) = x^4 + 1$. Solve the differential equation $dy/dx = x^4 + 1$.

(c) Find the solution to this differential equation that satisfies $y = F(0)$ when $x = 0$.

(d) Show that $\int_0^1 (x^4 + 1)\,dx = \frac{6}{5}$.

## Hint

$F(0)$ is an integral over an interval of length zero, and $dy/dx = x^4 + 1$ is solved by integrating: $y = x^5/5 + x + C$.

## Solution

**(a)** $F(0) = \int_0^0 (t^4 + 1)\,dt = 0$.

**(b)** Since $dy/dx = x^4 + 1$, integrating gives
$$y = \int (x^4 + 1)\,dx = \frac{x^5}{5} + x + C.$$

**(c)** The condition $y = F(0) = 0$ at $x = 0$ gives $C = 0$, so
$$y = \frac{x^5}{5} + x.$$
This is exactly $F$, as it must be.

**(d)** By the Second Fundamental Theorem,
$$\int_0^1 (x^4 + 1)\,dx = \left[\frac{x^5}{5} + x\right]_0^1 = \frac{1}{5} + 1 = \boxed{\frac{6}{5}}.$$
