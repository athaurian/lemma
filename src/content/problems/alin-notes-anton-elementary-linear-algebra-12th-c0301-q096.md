---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q096"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 96
question_label: "5.1 Exercise 31"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the result of Exercise 28 to prove that if

$$p(\lambda) = \lambda^{2} + c_{1}\lambda + c_{2}$$

is the characteristic polynomial of a $2 \times 2$ matrix, then

$$p(A) = A^{2} + c_{1}A + c_{2}I = 0.$$

(Stated informally, $A$ satisfies its characteristic equation. This result is true as well for $n \times n$ matrices.)

## Hint

By Exercise 28, $c_{1} = -\operatorname{tr}(A)$ and $c_{2} = \det(A)$. Write $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and compute $A^{2} - (a + d)A + (ad - bc)I$ entry by entry.

## Solution

Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. By Exercise 28,

$$p(\lambda) = \lambda^{2} - \operatorname{tr}(A)\lambda + \det(A),$$

so $c_{1} = -\operatorname{tr}(A) = -(a + d)$ and $c_{2} = \det(A) = ad - bc$. Also

$$A^{2} = \begin{bmatrix} a^{2} + bc & ab + bd \\ ac + cd & bc + d^{2} \end{bmatrix}.$$

Therefore

$$A^{2} + c_{1}A + c_{2}I = A^{2} - (a + d)A + (ad - bc)I.$$

Compute each entry of this $2 \times 2$ matrix:

- Entry $(1,1)$: $a^{2} + bc - (a + d)a + (ad - bc) = a^{2} + bc - a^{2} - ad + ad - bc = 0$.
- Entry $(1,2)$: $ab + bd - (a + d)b = b(a + d) - b(a + d) = 0$.
- Entry $(2,1)$: $ac + cd - (a + d)c = c(a + d) - c(a + d) = 0$.
- Entry $(2,2)$: $bc + d^{2} - (a + d)d + (ad - bc) = bc + d^{2} - ad - d^{2} + ad - bc = 0$.

Every entry is $0$, so $p(A) = A^{2} + c_{1}A + c_{2}I = 0$.
