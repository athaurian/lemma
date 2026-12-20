---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q116"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q116.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 323)"
rubric_files: []
has_diagram: false
---

## Problem

For each homogeneous lamina $R_1$ and $R_2$ shown in Figure 16, find $m$, $M_y$, $M_x$, $\bar{x}$, and $\bar{y}$.

## Hint

Read the outlines from the figure: $R_1$ is a triangle and $R_2$ is a rectangle. With unit density the mass is the area, and the moments are integrals of $x\,y$ and $y^2/2$ over each region.

## Solution

From Figure 16, $R_1$ is the triangle with vertices $(0,0)$, $(1,0)$, $(1,1)$ under $y = x$, and $R_2$ is the rectangle $[1,3]\times[0,1]$. Take density $\delta = 1$, so mass equals area.

**For $R_1$:**

$$m = \int_0^1 x\,dx = \frac{1}{2}, \qquad M_y = \int_0^1 x\cdot x\,dx = \frac{1}{3}, \qquad M_x = \frac{1}{2}\int_0^1 x^2\,dx = \frac{1}{6}.$$

$$\bar{x} = \frac{1/3}{1/2} = \frac{2}{3}, \qquad \bar{y} = \frac{1/6}{1/2} = \frac{1}{3}.$$

**For $R_2$:**

$$m = \int_1^3 1\,dx = 2, \qquad M_y = \int_1^3 x\,dx = 4, \qquad M_x = \frac{1}{2}\int_1^3 1\,dx = 1.$$

$$\bar{x} = \frac{4}{2} = 2, \qquad \bar{y} = \frac{1}{2}.$$

$$\boxed{R_1:\quad m = \frac{1}{2},\ M_y = \frac{1}{3},\ M_x = \frac{1}{6},\ \bar{x} = \frac{2}{3},\ \bar{y} = \frac{1}{3}}$$

$$\boxed{R_2:\quad m = 2,\ M_y = 4,\ M_x = 1,\ \bar{x} = 2,\ \bar{y} = \frac{1}{2}}$$
