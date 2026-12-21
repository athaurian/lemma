---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q018"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 18
question_label: "4.9 Exercise 18"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q018.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 14"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q014"
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15-18 confirm the orthogonality statements in the two parts of Theorem 4.9.7 for the given matrix.

18. The matrix in Exercise 14.

## Hint

Theorem 4.9.7 says the null space of $A$ is the orthogonal complement of the row space in $\mathbb{R}^n$, and the null space of $A^T$ is the orthogonal complement of the column space in $\mathbb{R}^m$. Check orthogonality of basis vectors and that the dimensions add up.

## Solution

For $A = \begin{bmatrix} 3 & 4 & 0 & 7 \\ 1 & -5 & 2 & -2 \\ -1 & 4 & 0 & -3 \\ 1 & -1 & 2 & 2 \end{bmatrix}$ from Exercise 14, $\operatorname{rank}(A) = 4$, so $A$ is invertible.

**Part (a).** The null space of $A$ is $\{\mathbf{0}\}$ and the row space is $\mathbb{R}^4$. Since the only vector orthogonal to every vector of $\mathbb{R}^4$ is $\mathbf{0}$, the null space is the orthogonal complement of the row space in $\mathbb{R}^4$.

**Part (b).** The column space is $\mathbb{R}^4$ and the null space of $A^T$ is $\{\mathbf{0}\}$, so again the two spaces are orthogonal complements in $\mathbb{R}^4$.

In both parts the dimensions are $4$ and $0$, which add to $4$.
