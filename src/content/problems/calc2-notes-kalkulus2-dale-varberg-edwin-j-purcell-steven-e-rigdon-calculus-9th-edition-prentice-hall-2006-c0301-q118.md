---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q118"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"

source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 323)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the homogeneous laminas $R_1$ and $R_2$ shown in Figure 18 and the homogeneous lamina $R_3$, which is the union of $R_1$ and $R_2$. For $i = 1, 2, 3$, let $m(R_i)$, $M_y(R_i)$, and $M_x(R_i)$ denote the mass, the moment about the $y$-axis, and the moment about the $x$-axis, respectively, of $R_i$. Show that

$$m(R_3) = m(R_1) + m(R_2),$$

$$M_y(R_3) = M_y(R_1) + M_y(R_2),$$

$$M_x(R_3) = M_x(R_1) + M_x(R_2).$$

## Hint

Write each quantity as an integral over the interval where the lamina lives and use the additivity of the definite integral over adjacent intervals.

## Solution

In Figure 18 the lamina $R_1$ lies over $[a, b]$ between $y = f(x)$ and $y = g(x)$, and $R_2$ lies over $[b, c]$ between the same two curves, with $f(x) \le g(x)$. Their union $R_3$ lies over $[a, c]$ between $f$ and $g$. Let the density be $\delta$.

For the masses,

$$m(R_1) = \delta\int_a^b [g(x) - f(x)]\,dx, \qquad m(R_2) = \delta\int_b^c [g(x) - f(x)]\,dx.$$

Adding and using $\int_a^b + \int_b^c = \int_a^c$,

$$m(R_1) + m(R_2) = \delta\int_a^c [g(x) - f(x)]\,dx = m(R_3).$$

The same argument applies to the moments, since the integrands are the same functions:

$$M_y(R_1) + M_y(R_2) = \delta\int_a^b x[g(x) - f(x)]\,dx + \delta\int_b^c x[g(x) - f(x)]\,dx = \delta\int_a^c x[g(x) - f(x)]\,dx = M_y(R_3),$$

$$M_x(R_1) + M_x(R_2) = \frac{\delta}{2}\int_a^b \left[(g(x))^2 - (f(x))^2\right]dx + \frac{\delta}{2}\int_b^c \left[(g(x))^2 - (f(x))^2\right]dx = \frac{\delta}{2}\int_a^c \left[(g(x))^2 - (f(x))^2\right]dx = M_x(R_3).$$

Each additivity statement therefore follows from the additivity of the integral over adjacent intervals. $\blacksquare$
