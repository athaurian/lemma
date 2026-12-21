---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 56
question_label: "7.1 Exercise 7"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q56.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by the orthogonal matrix in Exercise 5. Find $T_A(\mathbf{x})$ for the vector $\mathbf{x} = (-2, 3, 5)$, and confirm that $\|T_A(\mathbf{x})\| = \|\mathbf{x}\|$ relative to the Euclidean inner product on $\mathbb{R}^3$.

## Hint

Multiply $\mathbf{x}$ by the orthogonal matrix from Exercise 5, then compare the squares of the two norms. An orthogonal matrix preserves the Euclidean norm.

## Solution

With $A = \begin{bmatrix} 4/5 & 0 & -3/5 \\ -9/25 & 4/5 & -12/25 \\ 12/25 & 3/5 & 16/25 \end{bmatrix}$,
$$T_A(\mathbf{x}) = A\mathbf{x} = \begin{bmatrix} -23/5 \\ 18/25 \\ 101/25 \end{bmatrix}.$$
Now $\|\mathbf{x}\|^2 = 4+9+25 = 38$, and
$$\|T_A(\mathbf{x})\|^2 = \frac{529}{25}+\frac{324}{625}+\frac{10201}{625} = \frac{13225+324+10201}{625} = \frac{23750}{625} = 38.$$
Both norms equal $\sqrt{38}$.
