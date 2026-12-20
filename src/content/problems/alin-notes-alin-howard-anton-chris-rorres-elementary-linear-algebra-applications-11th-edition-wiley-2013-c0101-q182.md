---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q182"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 15-18, find the values of $k$ for which the matrix $A$ is invertible.

15. $A = \begin{bmatrix} k - 3 & -2 \\ -2 & k - 2 \end{bmatrix}$

## Hint

Compute $\det(A)$ as a polynomial in $k$. The matrix is invertible exactly when this polynomial is nonzero, so first find where it vanishes.

## Solution

For a $2 \times 2$ matrix,
$$\det(A) = \begin{vmatrix} k - 3 & -2 \\ -2 & k - 2 \end{vmatrix} = (k - 3)(k - 2) - (-2)(-2) = k^{2} - 5k + 6 - 4 = k^{2} - 5k + 2.$$
The matrix is invertible exactly when $\det(A) \neq 0$. The quadratic formula gives the zeros of $k^{2} - 5k + 2$:
$$k = \frac{5 \pm \sqrt{25 - 8}}{2} = \frac{5 \pm \sqrt{17}}{2}.$$
Therefore $A$ is invertible for
$$k \neq \frac{5 - \sqrt{17}}{2} \quad \text{and} \quad k \neq \frac{5 + \sqrt{17}}{2}.$$

## Rubric Notes

Official answer key: $k \neq \frac{5-\sqrt{17}}{2}$ and $k \neq \frac{5+\sqrt{17}}{2}$
