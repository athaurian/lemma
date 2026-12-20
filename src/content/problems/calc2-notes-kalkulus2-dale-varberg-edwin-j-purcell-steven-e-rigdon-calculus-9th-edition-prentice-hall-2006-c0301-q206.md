---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q206"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q206.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

Problems 1-7 refer to the plane region $R$ bounded by the curve $y = x - x^2$ and the $x$-axis (Figure 1).

Use Pappus's Theorem and Problems 1 and 6 to find the volumes of the solids $S_1$, $S_2$, $S_3$, and $S_4$ above.

## Hint

Pappus's Theorem gives $V = 2\pi\rho A$, where $\rho$ is the distance from the centroid to the axis of revolution.

## Solution

The region has area $A = \frac{1}{6}$ and centroid $(\bar{x}, \bar{y}) = \left(\frac{1}{2}, \frac{1}{10}\right)$. For each solid, $\rho$ is the distance from the centroid to the axis of revolution.

- $S_1$, about the $x$-axis: $\rho = \bar{y} = \frac{1}{10}$, so $V_1 = 2\pi\cdot\frac{1}{10}\cdot\frac{1}{6} = \frac{\pi}{30}$.
- $S_2$, about the $y$-axis: $\rho = \bar{x} = \frac{1}{2}$, so $V_2 = 2\pi\cdot\frac{1}{2}\cdot\frac{1}{6} = \frac{\pi}{6}$.
- $S_3$, about $y = -2$: $\rho = \bar{y} + 2 = \frac{21}{10}$, so $V_3 = 2\pi\cdot\frac{21}{10}\cdot\frac{1}{6} = \frac{7\pi}{10}$.
- $S_4$, about $x = 3$: $\rho = 3 - \bar{x} = \frac{5}{2}$, so $V_4 = 2\pi\cdot\frac{5}{2}\cdot\frac{1}{6} = \frac{5\pi}{6}$.

$$\boxed{V_1 = \frac{\pi}{30},\quad V_2 = \frac{\pi}{6},\quad V_3 = \frac{7\pi}{10},\quad V_4 = \frac{5\pi}{6}}$$
