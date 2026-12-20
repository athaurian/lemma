---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q276"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.4"
paper_slug: "varberg-calculus-9e-ps04"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q276.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 37)"
rubric_files: []
---

## Problem

In Problems 31-38, plot the graphs of both equations on the same coordinate plane. Find and label the points of intersection of the two graphs (see Example 4).

$$\begin{gathered}y = 4x + 3 \\[2pt] x^2 + y^2 = 81\end{gathered}$$

## Hint

Substitute the line into the circle and simplify the radical in the quadratic formula.

## Solution

Substituting $y = 4x + 3$ into $x^2 + y^2 = 81$ gives
$$x^2 + (4x + 3)^2 = 81, \quad \text{so} \quad 17x^2 + 24x - 72 = 0.$$
The quadratic formula gives
$$x = \frac{-24 \pm \sqrt{576 + 4896}}{34} = \frac{-24 \pm \sqrt{5472}}{34} = \frac{-24 \pm 12\sqrt{38}}{34} = \frac{-12 \pm 6\sqrt{38}}{17}.$$
Then $y = 4x + 3 = \frac{3 \pm 24\sqrt{38}}{17}$ with the same sign choice.

The points of intersection are approximately $(1.47, 8.88)$ and $(-2.88, -8.53)$. The circle has center $(0, 0)$ and radius $9$, and the line has slope $4$ and $y$-intercept $3$.
