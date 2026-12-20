---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q32"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 32
question_label: "3.7 Exercise 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider $x = \sqrt{5 + x}$.

(a) Apply the Fixed-Point Algorithm starting with $x_1 = 0$ to find $x_2$, $x_3$, $x_4$, and $x_5$.

(b) Algebraically solve for $x$ in $x = \sqrt{5 + x}$.

(c) Evaluate $\sqrt{5 + \sqrt{5 + \sqrt{5 + \cdots}}}$.

## Hint

Iterate $x_{n+1} = \sqrt{5 + x_n}$, then square the fixed-point equation and discard the extraneous root.

## Solution

**(a)** With $x_{n+1} = \sqrt{5 + x_n}$ and $x_1 = 0$:
$$x_2 = \sqrt5 \approx 2.23607,\quad x_3 = \sqrt{5 + \sqrt5} \approx 2.68999,\quad x_4 \approx 2.77308,\quad x_5 \approx 2.78803.$$

**(b)** Squaring $x = \sqrt{5+x}$ gives $x^2 = 5 + x$, so $x^2 - x - 5 = 0$ and
$$x = \frac{1 \pm \sqrt{21}}{2}.$$
Since the right-hand side is nonnegative, $x = \frac{1+\sqrt{21}}{2} \approx 2.79129$ (the negative root is extraneous).

**(c)** The continued radical is the fixed point of the iteration, so
$$\sqrt{5 + \sqrt{5 + \sqrt{5 + \cdots}}} = \boxed{\frac{1+\sqrt{21}}{2} \approx 2.79129}.$$
