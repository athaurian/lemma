---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 50
question_label: "T1"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q100.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 369 / book p. 355)"
rubric_files: []
has_diagram: false
---

## Problem

T1. (a) Confirm that the following matrix generates an inner product.

$$A = \begin{bmatrix} 5 & 8 & 6 & -13 \\ 3 & -1 & 0 & -9 \\ 0 & 1 & -1 & 0 \\ 2 & 4 & 3 & -5 \end{bmatrix}$$

(b) For the following vectors, use the inner product in part (a) to compute $\langle \mathbf{u}, \mathbf{v} \rangle$, first by Formula (5) and then by Formula (6).

$$\mathbf{u} = \begin{bmatrix} 1 \\ -2 \\ 0 \\ 3 \end{bmatrix} \text{ and } \mathbf{v} = \begin{bmatrix} 0 \\ 1 \\ -1 \\ 2 \end{bmatrix}$$

## Hint

The matrix generates an inner product exactly when it is invertible, so check $\det A \ne 0$. Formula (5) is $\langle \mathbf{u}, \mathbf{v} \rangle = A\mathbf{u} \cdot A\mathbf{v}$ and Formula (6) is $\langle \mathbf{u}, \mathbf{v} \rangle = \mathbf{v}^T A^T A\mathbf{u}$.

## Solution

(a) Compute $\det A = 1 \ne 0$, so $A$ is invertible. By the result of Exercise 47, $\langle \mathbf{u}, \mathbf{v} \rangle = A\mathbf{u} \cdot A\mathbf{v}$ satisfies the four inner product axioms, hence generates an inner product.

(b) By Formula (5),

$$A\mathbf{u} = \begin{bmatrix} -50 \\ -22 \\ -2 \\ -21 \end{bmatrix}, \qquad A\mathbf{v} = \begin{bmatrix} -24 \\ -19 \\ 2 \\ -9 \end{bmatrix},$$

so

$$\langle \mathbf{u}, \mathbf{v} \rangle = A\mathbf{u} \cdot A\mathbf{v} = (-50)(-24) + (-22)(-19) + (-2)(2) + (-21)(-9) = 1200 + 418 - 4 + 189 = 1803.$$

By Formula (6), $\langle \mathbf{u}, \mathbf{v} \rangle = \mathbf{v}^T A^T A\mathbf{u} = (A\mathbf{v})^T(A\mathbf{u}) = (A\mathbf{u}) \cdot (A\mathbf{v}) = 1803$, the same value.
