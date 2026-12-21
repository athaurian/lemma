---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q140.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

26. Consider the linear systems

$$\begin{bmatrix} 1 & -2 & 3 \\ 2 & 1 & 4 \\ 1 & -7 & 5 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$$

and

$$\begin{bmatrix} 1 & -2 & 3 \\ 2 & 1 & 4 \\ 1 & -7 & 5 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 2 \\ 7 \\ -1 \end{bmatrix}$$

(a) Find a general solution of the homogeneous system.

(b) Confirm that $x_1 = 1$, $x_2 = 1$, $x_3 = 1$ is a solution of the nonhomogeneous system.

(c) Use the results in parts (a) and (b) to find a general solution of the nonhomogeneous system.

(d) Check your result in part (c) by solving the nonhomogeneous system directly.

## Hint

Reduce the coefficient matrix; the rows satisfy $R_3 - R_1 = -(R_2 - 2R_1)$.

## Solution

(a) The coefficient matrix has nullspace spanned by $(-11, 2, 5)$:

$$\mathbf{x} = t(-11, 2, 5).$$

(b) $1 - 2 + 3 = 2$, $2 + 1 + 4 = 7$, $1 - 7 + 5 = -1$. Yes.

(c)

$$\mathbf{x} = (1, 1, 1) + t(-11, 2, 5).$$

(d) Directly, the augmented matrix reduces to $x_1 - 2x_2 + 3x_3 = 2$ and $5x_2 - 2x_3 = -3$, so $x_3 = t$, $x_2 = \tfrac{2t - 3}{5}$, $x_1 = 2 + 2x_2 - 3x_3 = 2 + \tfrac{4t - 6}{5} - 3t = \tfrac{4 - 11t}{5}$. This is exactly $(1, 1, 1) + t(-11, 2, 5)$ scaled by $t/5$.
