---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q33"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 33
question_label: "3.7 Exercise 33"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider $x = 1 + \frac{1}{x}$.

(a) Apply the Fixed-Point Algorithm starting with $x_1 = 1$ to find $x_2$, $x_3$, $x_4$, and $x_5$.

(b) Algebraically solve for $x$ in $x = 1 + \frac{1}{x}$.

(c) Evaluate the following expression. (An expression like this is called a continued fraction.)
$$1 + \frac{1}{1 + \frac{1}{1 + \frac{1}{1 + \cdots}}}$$

## Hint

Iterate $x_{n+1} = 1 + 1/x_n$ and note the fractions that appear; then clear denominators in the fixed-point equation.

## Solution

**(a)** With $x_{n+1} = 1 + \frac{1}{x_n}$ and $x_1 = 1$:
$$x_2 = 2,\quad x_3 = \frac32,\quad x_4 = \frac53,\quad x_5 = \frac85.$$
These are ratios of consecutive Fibonacci numbers, converging to $\varphi \approx 1.61803$.

**(b)** Multiplying $x = 1 + \frac1x$ by $x$ gives $x^2 = x + 1$, so $x^2 - x - 1 = 0$ and
$$x = \frac{1 \pm \sqrt5}{2}.$$

**(c)** The continued fraction is the fixed point $\varphi = \frac{1+\sqrt5}{2}$ of the iteration, so
$$1 + \frac{1}{1 + \frac{1}{1 + \frac{1}{1 + \cdots}}} = \boxed{\frac{1+\sqrt5}{2} \approx 1.61803}.$$
