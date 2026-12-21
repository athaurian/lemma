---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q217"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 0
question_label: "TF(h)"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

(h) For every square matrix $A$ and every scalar $c$, it is true that $\det(cA) = c\det(A)$.

## Hint

Multiplying a matrix by $c$ multiplies every one of its $n$ rows by $c$.

## Solution

For an $n \times n$ matrix, $cA$ scales each of the $n$ rows by $c$, and a determinant is linear in each row. Hence

$$\det(cA) = c^{n} \det(A).$$

The claimed identity $\det(cA) = c\det(A)$ fails whenever $n \ge 2$ and $c \neq 0, 1$. For example, with $A = I_{2}$ and $c = 2$:

$$\det(2I_{2}) = \begin{vmatrix} 2 & 0 \\ 0 & 2 \end{vmatrix} = 4, \quad \text{but} \quad 2\det(I_{2}) = 2.$$

The statement is **False**.
