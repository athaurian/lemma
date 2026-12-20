---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q68"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 29
question_label: "13.5 Exercise 29"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q68.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Refer to the lamina of Problem 13, for which we found $I_y=5a^5/12$. Find

(a) $m$

(b) $\bar{x}$

(c) $I_L$

where $L$ is a line through $(\bar{x},\bar{y})$ parallel to the $y$-axis (see Problem 28).

## Hint

From Problem 13, $\delta=x+y$ on the square $[0,a]^2$ with $m=a^3$ and $\bar{x}=7a/12$. Then $I_L=I_y-m\bar{x}^2$.

## Solution

(a) $m=\int_0^a\int_0^a(x+y)\,dy\,dx = a^3$.

(b) $M_y=\int_0^a\int_0^a x(x+y)\,dy\,dx = \frac{a^4}{3}+\frac{a^4}{4}=\frac{7a^4}{12}$, so $\bar{x}=\frac{7a}{12}$.

(c) By the Parallel Axis Theorem, $$I_L = I_y - m\bar{x}^2 = \frac{5a^5}{12}-a^3\cdot\frac{49a^2}{144} = \boxed{\frac{11a^5}{144}}$$
