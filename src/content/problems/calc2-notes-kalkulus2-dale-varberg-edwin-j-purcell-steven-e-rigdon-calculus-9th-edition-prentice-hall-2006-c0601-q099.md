---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q099"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 67
question_label: "11.7 Exercise 67"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q099.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a curve given by a polynomial $P_5(x)$ that provides a smooth transition between two horizontal lines. That is, assume a function of the form $P_5(x) = a_0 + a_1x + a_2x^2 + a_3x^3 + a_4x^4 + a_5x^5$, which provides a smooth transition between $y = 0$ for $x \le 0$ and $y = 1$ for $x \ge 1$ in such a way that the function, its derivative, and curvature are all continuous for all values of $x$.

$$y = \begin{cases} 0 & \text{if } x \le 0 \\ P_5(x) & \text{if } 0 < x < 1 \\ 1 & \text{if } x \ge 1 \end{cases}$$

Hint: $P_5(x)$ must satisfy the six conditions $P_5(0) = 0$, $P_5'(0) = 0$, $P_5''(0) = 0$, $P_5(1) = 1$, $P_5'(1) = 0$, and $P_5''(1) = 0$. Use these...

## Hint

Solve the linear system for $a_0,\dots,a_5$. Continuity of curvature follows from continuity of $y'$ and $y''$.

## Solution

The six conditions give

$$a_0 = a_1 = a_2 = 0, \qquad a_3+a_4+a_5 = 1, \qquad 3a_3+4a_4+5a_5 = 0, \qquad 6a_3+12a_4+20a_5 = 0.$$

Solving: subtracting three times the first equation from the second gives $a_4+2a_5 = -3$, and subtracting six times the first from the third gives $3a_4+7a_5 = -3$. Substitution yields $a_5 = 6$, $a_4 = -15$, $a_3 = 10$. Hence

$$P_5(x) = 10x^3 - 15x^4 + 6x^5.$$

Because $y'$ and $y''$ are continuous at $x = 0$ and $x = 1$ (all matching values are $0$), the curvature $\kappa = |y''|/(1+y'^2)^{3/2}$ is continuous there as well.
