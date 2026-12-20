---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q271"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.4"
paper_slug: "varberg-calculus-9e-ps04"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q271.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 31-38, plot the graphs of both equations on the same coordinate plane. Find and label the points of intersection of the two graphs (see Example 4).

$$\begin{gathered}y = -2x + 3 \\[2pt] y = -2(x - 4)^2\end{gathered}$$

## Hint

Divide both sides by $-2$ first to keep the algebra light.

## Solution

Equating the right sides and dividing by $-2$,
$$x - \tfrac32 = (x - 4)^2 = x^2 - 8x + 16,$$
so $2x^2 - 18x + 35 = 0$ after clearing the fraction. The quadratic formula gives
$$x = \frac{18 \pm \sqrt{324 - 280}}{4} = \frac{18 \pm 2\sqrt{11}}{4} = \frac{9 \pm \sqrt{11}}{2}.$$
Then $y = -2x + 3 = -6 \mp \sqrt{11}$.

The points of intersection are $\left(\tfrac{9 + \sqrt{11}}{2}, -6 - \sqrt{11}\right) \approx (6.16, -9.32)$ and $\left(\tfrac{9 - \sqrt{11}}{2}, -6 + \sqrt{11}\right) \approx (2.84, -2.68)$. The line has intercepts $(0, 3)$ and $(\tfrac32, 0)$, and the parabola opens downward with vertex $(4, 0)$.
