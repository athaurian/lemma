---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q31"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 31
question_label: "3.7 Exercise 31"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider $x = \sqrt{1 + x}$.

(a) Apply the Fixed-Point Algorithm starting with $x_1 = 0$ to find $x_2$, $x_3$, $x_4$, and $x_5$.

(b) Algebraically solve for $x$ in $x = \sqrt{1 + x}$.

(c) Evaluate $\sqrt{1 + \sqrt{1 + \sqrt{1 + \cdots}}}$.

## Hint

Iterate $x_{n+1} = \sqrt{1 + x_n}$, then square the fixed-point equation and discard the extraneous root.

## Solution

**(a)** With $x_{n+1} = \sqrt{1 + x_n}$ and $x_1 = 0$:
$$x_2 = 1,\quad x_3 = \sqrt{2} \approx 1.41421,\quad x_4 = \sqrt{1 + \sqrt2} \approx 1.55377,\quad x_5 = \sqrt{1 + \sqrt{1 + \sqrt2}} \approx 1.59805.$$

**(b)** Squaring $x = \sqrt{1+x}$ gives $x^2 = 1 + x$, so $x^2 - x - 1 = 0$ and
$$x = \frac{1 \pm \sqrt5}{2}.$$
Since the right-hand side $\sqrt{1+x}$ is nonnegative, $x = \frac{1+\sqrt5}{2} \approx 1.61803$ (the root $\frac{1-\sqrt5}{2} \approx -0.61803$ is extraneous).

**(c)** The continued radical is the fixed point of the iteration, so
$$\sqrt{1 + \sqrt{1 + \sqrt{1 + \cdots}}} = \boxed{\frac{1+\sqrt5}{2} \approx 1.61803}.$$
