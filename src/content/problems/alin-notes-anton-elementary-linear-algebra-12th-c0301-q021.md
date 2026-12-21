---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q021"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 21
question_label: "4.9 Exercise 21"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q021.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 10"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q010"
has_diagram: false
has_illegible: false
---

## Problem

21. a. Find an equation relating $\operatorname{nullity}(A)$ and $\operatorname{nullity}(A^T)$ for the matrix in Exercise 10.

b. Find an equation relating $\operatorname{nullity}(A)$ and $\operatorname{nullity}(A^T)$ for a general $m \times n$ matrix.

## Hint

Apply Formula (4) to $A$ and to $A^T$, using $\operatorname{rank}(A) = \operatorname{rank}(A^T)$.

## Solution

**a.** For $A = \begin{bmatrix} 1 & 2 & 4 & 0 \\ -3 & 1 & 5 & 2 \\ -2 & 3 & 9 & 2 \end{bmatrix}$ from Exercise 10, $m = 3$, $n = 4$ and $\operatorname{rank}(A) = 2$. Hence
$$\operatorname{nullity}(A) = 4 - 2 = 2,\qquad \operatorname{nullity}(A^T) = 3 - 2 = 1,$$
so $\operatorname{nullity}(A) = \operatorname{nullity}(A^T) + 1$, that is, $\operatorname{nullity}(A) - \operatorname{nullity}(A^T) = n - m = 1$.

**b.** In general, for an $m \times n$ matrix,
$$\operatorname{nullity}(A) = n - \operatorname{rank}(A),\qquad \operatorname{nullity}(A^T) = m - \operatorname{rank}(A^T) = m - \operatorname{rank}(A).$$
Subtracting,
$$\operatorname{nullity}(A) - \operatorname{nullity}(A^T) = n - m,$$
equivalently $\operatorname{nullity}(A) + m = \operatorname{nullity}(A^T) + n$.
