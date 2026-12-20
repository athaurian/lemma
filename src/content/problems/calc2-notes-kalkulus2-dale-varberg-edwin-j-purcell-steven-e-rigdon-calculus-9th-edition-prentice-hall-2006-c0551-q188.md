---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q188"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-review-sample"
question_number: 23
question_label: "Sample Test Problem 23"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q188.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 562)"
rubric_files: []
has_diagram: false
---

## Problem

23. A rotation of axes through $\theta = 45^\circ$ transforms $x^2 + 3xy + y^2 = 10$ into $ru^2 + sv^2 = 10$. Determine $r$ and $s$, name the corresponding conic, and find the distance between its foci.

## Hint

Under a rotation the coefficients $r$ and $s$ are the eigenvalues of the matrix $\begin{pmatrix} A & B/2 \\ B/2 & C \end{pmatrix}$.

## Solution

With $A = 1$, $B = 3$, $C = 1$, the matrix is $\begin{pmatrix} 1 & 3/2 \\ 3/2 & 1 \end{pmatrix}$, whose eigenvalues are

$$r, s = \frac{A + C}{2} \pm \frac{1}{2}\sqrt{(A - C)^2 + B^2} = 1 \pm \frac32,$$

so $r = 5/2$ and $s = -1/2$. The equation is $\frac{5}{2}u^2 - \frac{1}{2}v^2 = 10$, or

$$\frac{u^2}{4} - \frac{v^2}{20} = 1,$$

a hyperbola. Here $a^2 = 4$ and $b^2 = 20$, so $c^2 = 24$ and $c = 2\sqrt6$. The distance between the foci is $2c = 4\sqrt6 \approx 9.80$.