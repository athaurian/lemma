---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 31
question_label: "T1"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q145.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 186 / book p. 172)"
rubric_files: []
has_diagram: false
---

## Problem

T1. Find the general solution of the homogeneous linear system

$$\begin{bmatrix} 2 & 6 & -4 & 0 & 4 & 0 \\ 0 & 0 & 1 & 2 & 0 & 3 \\ 6 & 18 & -15 & -6 & 12 & -9 \\ 1 & 3 & 0 & 4 & 2 & 9 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \\ x_5 \\ x_6 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \\ 0 \end{bmatrix}$$

and confirm that each solution vector is orthogonal to every row vector of the coefficient matrix in accordance with Theorem 3.4.3.

## Hint

Reduce the coefficient matrix: the rows satisfy $R_3 = 3R_1 - 3R_2$ and $2R_4 - R_1 = 2R_2 + (0,0,0,0,0,3)$.

## Solution

Row reduction gives $x_6 = 0$, $x_3 = -2x_4$, and $x_1 = -3x_2 - 4x_4 - 2x_5$. With $x_2 = r$, $x_4 = s$, $x_5 = t$:

$$\mathbf{x} = r(-3, 1, 0, 0, 0, 0) + s(-4, 0, -2, 1, 0, 0) + t(-2, 0, 0, 0, 1, 0).$$

Each row of the coefficient matrix has zero dot product with each of these three vectors. For example, with $\mathbf{r}_1 = (2, 6, -4, 0, 4, 0)$:

$$\mathbf{r}_1\cdot(-3, 1, 0, 0, 0, 0) = -6 + 6 = 0, \quad \mathbf{r}_1\cdot(-4, 0, -2, 1, 0, 0) = -8 + 8 = 0, \quad \mathbf{r}_1\cdot(-2, 0, 0, 0, 1, 0) = -4 + 4 = 0,$$

and similarly for the other rows.
