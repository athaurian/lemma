---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q275"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.4"
paper_slug: "varberg-calculus-9e-ps04"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q275.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 37)"
rubric_files: []
---

## Problem

In Problems 31-38, plot the graphs of both equations on the same coordinate plane. Find and label the points of intersection of the two graphs (see Example 4).

$$\begin{gathered}y - 3x = 1 \\[2pt] x^2 + 2x + y^2 = 15\end{gathered}$$

## Hint

Write the line as $y = 3x + 1$ and substitute into the circle.

## Solution

The line is $y = 3x + 1$. Substituting into $x^2 + 2x + y^2 = 15$ gives
$$x^2 + 2x + (3x + 1)^2 = 15, \quad \text{so} \quad 10x^2 + 8x - 14 = 0,$$
that is $5x^2 + 4x - 7 = 0$. The quadratic formula gives
$$x = \frac{-4 \pm \sqrt{16 + 140}}{10} = \frac{-4 \pm 2\sqrt{39}}{10} = \frac{-2 \pm \sqrt{39}}{5}.$$
Then $y = 3x + 1 = \frac{-1 \pm 3\sqrt{39}}{5}$ with the same sign choice.

The points of intersection are $\left(\tfrac{-2 + \sqrt{39}}{5}, \tfrac{-1 + 3\sqrt{39}}{5}\right) \approx (0.85, 3.55)$ and $\left(\tfrac{-2 - \sqrt{39}}{5}, \tfrac{-1 - 3\sqrt{39}}{5}\right) \approx (-1.65, -3.95)$. Completing the square, $x^2 + 2x + y^2 = 15$ becomes $(x + 1)^2 + y^2 = 16$, the circle with center $(-1, 0)$ and radius $4$.
