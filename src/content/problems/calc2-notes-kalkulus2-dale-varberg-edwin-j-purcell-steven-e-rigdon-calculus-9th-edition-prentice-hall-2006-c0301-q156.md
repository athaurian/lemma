---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q156"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q156.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

The **median** of a continuous random variable $X$ is a value $x_0$ such that $P(X \le x_0) = 0.5$. Find the median of a uniform random variable on the interval $[a, b]$.

## Hint

Use the CDF of the uniform distribution and solve $F(x_0) = 1/2$.

## Solution

For the uniform distribution on $[a, b]$ the CDF is
$$F(x) = \frac{x - a}{b - a}, \quad a \le x \le b.$$
The median $x_0$ satisfies
$$\frac{x_0 - a}{b - a} = \frac{1}{2}.$$
Solving,
$$x_0 - a = \frac{b - a}{2} \quad \Rightarrow \quad x_0 = \frac{a + b}{2}.$$
So the median is the midpoint of the interval, as symmetry suggests.

$$\boxed{x_0 = \frac{a+b}{2}}$$
