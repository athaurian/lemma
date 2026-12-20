---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q189"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-review-sample"
question_number: 24
question_label: "Sample Test Problem 24"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q189.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 562)"
rubric_files: []
has_diagram: false
---

## Problem

24. Determine the rotation angle $\theta$ needed to eliminate the cross-product term in $7x^2 + 8xy + y^2 = 9$. Then obtain the corresponding $uv$-equation and identify the conic that it represents.

## Hint

Use $\cot 2\theta = \dfrac{A - C}{B}$ with $A = 7$, $B = 8$, $C = 1$, and the eigenvalues for the new coefficients.

## Solution

$\cot 2\theta = \dfrac{7 - 1}{8} = \dfrac34$, so $\tan 2\theta = 4/3$ and

$$\theta = \frac12\arctan\frac43 \approx 26.57^\circ.$$

The eigenvalues of $\begin{pmatrix} 7 & 4 \\ 4 & 1 \end{pmatrix}$ are $9$ and $-1$, so the $uv$-equation is

$$9u^2 - v^2 = 9, \qquad \text{that is,} \qquad u^2 - \frac{v^2}{9} = 1,$$

a hyperbola.