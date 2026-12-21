---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 160
question_label: "5.3 Exercise 9"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q160.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be the matrix given in Exercise 7, and let $B$ be the matrix

$$B = \begin{bmatrix} 1 - i \\ 2i \end{bmatrix}.$$

Confirm that these matrices have the properties stated in Theorem 5.3.2.

## Hint

Theorem 5.3.2 states that $\overline{\overline{A}} = A$, that $\overline{A^{T}} = \left(\overline{A}\right)^{T}$, and that $\overline{AB} = \overline{A}\,\overline{B}$. Compute each side.

## Solution

From Exercise 7, $A = \begin{bmatrix} -5i & 4 \\ 2 - i & 1 + 5i \end{bmatrix}$, so $\overline{A} = \begin{bmatrix} 5i & 4 \\ 2 + i & 1 - 5i \end{bmatrix}$.

(a) Conjugating $\overline{A}$ again returns every entry, so $\overline{\overline{A}} = \begin{bmatrix} -5i & 4 \\ 2 - i & 1 + 5i \end{bmatrix} = A$.

(b) $A^{T} = \begin{bmatrix} -5i & 2 - i \\ 4 & 1 + 5i \end{bmatrix}$, hence $\overline{A^{T}} = \begin{bmatrix} 5i & 2 + i \\ 4 & 1 - 5i \end{bmatrix}$. On the other side, $\left(\overline{A}\right)^{T} = \begin{bmatrix} 5i & 2 + i \\ 4 & 1 - 5i \end{bmatrix}$.

(c) $AB = \begin{bmatrix} -5i(1 - i) + 4(2i) \\ (2 - i)(1 - i) + (1 + 5i)(2i) \end{bmatrix} = \begin{bmatrix} -5 + 3i \\ -9 - i \end{bmatrix}$, so $\overline{AB} = \begin{bmatrix} -5 - 3i \\ -9 + i \end{bmatrix}$. On the other side, $\overline{A}\,\overline{B} = \begin{bmatrix} 5i & 4 \\ 2 + i & 1 - 5i \end{bmatrix}\begin{bmatrix} 1 + i \\ -2i \end{bmatrix} = \begin{bmatrix} -5 - 3i \\ -9 + i \end{bmatrix}$.

All three properties of Theorem 5.3.2 hold.
