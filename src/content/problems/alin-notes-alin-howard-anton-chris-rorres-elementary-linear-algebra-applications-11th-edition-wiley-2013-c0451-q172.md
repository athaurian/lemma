---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q172.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 493 / book p. 479)"
rubric_files: []
has_diagram: false
---

## Problem

6. Let $T : \mathbb{R}^3 \to \mathbb{R}^3$ be the linear operator defined by
$$T(x_1, x_2, x_3) = (x_1 - x_2, x_2 - x_1, x_1 - x_3).$$

(a) Find the matrix for $T$ with respect to the basis $B = \{v_1, v_2, v_3\}$, where
$$v_1 = (1, 0, 1), \quad v_2 = (0, 1, 1), \quad v_3 = (1, 1, 0).$$

(b) Verify that Formula (8) holds for every vector $x = (x_1, x_2, x_3)$ in $\mathbb{R}^3$.

(c) Is $T$ one-to-one? If so, find the matrix of $T^{-1}$ with respect to the basis $B$.

## Hint

The columns of $[T]_B$ are $[T(v_j)]_B$, obtained by solving $T(v_j) = av_1 + bv_2 + cv_3$. For a vector $x$, note $x = av_1 + bv_2 + cv_3$ means $x = (a + c, b + c, a + b)$. For (c) compute the determinant of $[T]_B$ or find a nonzero vector in the kernel.

## Solution

(a) $T(v_1) = (1, -1, 0)$, $T(v_2) = (-1, 1, -1)$, $T(v_3) = (0, 0, 1)$. Solving in $B$:
$$[T(v_1)]_B = \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}, \quad [T(v_2)]_B = \begin{bmatrix} -3/2 \\ 1/2 \\ 1/2 \end{bmatrix}, \quad [T(v_3)]_B = \begin{bmatrix} 1/2 \\ 1/2 \\ -1/2 \end{bmatrix}, \quad [T]_B = \begin{bmatrix} 1 & -3/2 & 1/2 \\ -1 & 1/2 & 1/2 \\ 0 & 1/2 & -1/2 \end{bmatrix}.$$

(b) For $x = (x_1, x_2, x_3)$ we have $[x]_B = \begin{bmatrix} (x_1 - x_2 + x_3)/2 \\ (-x_1 + x_2 + x_3)/2 \\ (x_1 + x_2 - x_3)/2 \end{bmatrix}$. Multiplying by $[T]_B$ gives
$$[T]_B[x]_B = \begin{bmatrix} (3x_1 - 2x_2 - x_3)/2 \\ (-x_1 + x_3)/2 \\ (x_1 - x_3)/2 \end{bmatrix}.$$
Directly, $T(x) = (x_1 - x_2, x_2 - x_1, x_1 - x_3)$, and applying the same coordinate rule gives the identical vector. Formula (8) holds for every $x$.

(c) $T$ is not one-to-one. Indeed $\det[T]_B = 0$, and also $T(1, 1, 1) = (0, 0, 0)$ with $(1,1,1) \ne 0$. Since $T$ is not one-to-one, $T^{-1}$ does not exist and there is no matrix for it.
