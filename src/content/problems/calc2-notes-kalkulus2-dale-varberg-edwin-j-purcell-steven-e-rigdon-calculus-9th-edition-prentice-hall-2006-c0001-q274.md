---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q274"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.4"
paper_slug: "varberg-calculus-9e-ps04"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q274.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 37)"
rubric_files: []
---

## Problem

In Problems 31-38, plot the graphs of both equations on the same coordinate plane. Find and label the points of intersection of the two graphs (see Example 4).

$$\begin{gathered}y = x - 1 \\[2pt] 2x^2 + 3y^2 = 12\end{gathered}$$

## Hint

Substitute the line into the ellipse and collect terms before using the quadratic formula.

## Solution

Substituting $y = x - 1$ into $2x^2 + 3y^2 = 12$ gives
$$2x^2 + 3(x - 1)^2 = 12, \quad \text{so} \quad 5x^2 - 6x - 9 = 0.$$
The quadratic formula gives
$$x = \frac{6 \pm \sqrt{36 + 180}}{10} = \frac{6 \pm 6\sqrt{6}}{10} = \frac{3 \pm 3\sqrt{6}}{5}.$$
Then $y = x - 1 = \frac{-2 \pm 3\sqrt{6}}{5}$ with the same sign choice.

The points of intersection are $\left(\tfrac{3 + 3\sqrt{6}}{5}, \tfrac{-2 + 3\sqrt{6}}{5}\right) \approx (2.07, 1.07)$ and $\left(\tfrac{3 - 3\sqrt{6}}{5}, \tfrac{-2 - 3\sqrt{6}}{5}\right) \approx (-0.87, -1.87)$. The second equation is the ellipse $\frac{x^2}{6} + \frac{y^2}{4} = 1$, and the line has slope $1$ and $y$-intercept $-1$.
