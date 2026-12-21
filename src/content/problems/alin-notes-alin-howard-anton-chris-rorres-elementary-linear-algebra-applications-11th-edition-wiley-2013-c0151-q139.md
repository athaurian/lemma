---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q139.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

25. Consider the linear systems

$$\begin{bmatrix} 3 & 2 & -1 \\ 6 & 4 & -2 \\ -3 & -2 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$$

and

$$\begin{bmatrix} 3 & 2 & -1 \\ 6 & 4 & -2 \\ -3 & -2 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 2 \\ 4 \\ -2 \end{bmatrix}$$

(a) Find a general solution of the homogeneous system.

(b) Confirm that $x_1 = 1$, $x_2 = 0$, $x_3 = 1$ is a solution of the nonhomogeneous system.

(c) Use the results in parts (a) and (b) to find a general solution of the nonhomogeneous system.

(d) Check your result in part (c) by solving the nonhomogeneous system directly.

## Hint

All three rows are multiples of $(3, 2, -1)$, so the systems reduce to one equation.

## Solution

(a) $3x_1 + 2x_2 - x_3 = 0$, so $x_3 = 3x_1 + 2x_2$ and

$$\mathbf{x} = s(1, 0, 3) + t(0, 1, 2).$$

(b) $3(1) + 2(0) - 1 = 2$, and the other rows are multiples: $6 + 0 - 2 = 4$ and $-3 + 0 + 1 = -2$. Yes.

(c)

$$\mathbf{x} = (1, 0, 1) + s(1, 0, 3) + t(0, 1, 2).$$

(d) Directly: the augmented matrix reduces to the single equation $3x_1 + 2x_2 - x_3 = 2$, whose general solution is exactly the one in (c) (set $x_1 = 1 + s$, $x_2 = t$, $x_3 = 1 + 3s + 2t$).
