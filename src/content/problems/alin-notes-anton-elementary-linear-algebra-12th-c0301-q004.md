---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q004"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 4
question_label: "4.9 Exercise 4"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q004.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3-6, the matrix $R$ is the reduced row echelon form of the matrix $A$.

a. By inspection of the matrix $R$, find the rank and nullity of $A$.

b. Confirm that the rank and nullity satisfy Formula (4).

c. Find the number of leading variables and the number of parameters in the general solution of $A\mathbf{x} = \mathbf{0}$ without solving the system.

4. $A = \begin{bmatrix} 2 & -1 & -3 \\ -1 & 2 & -3 \\ 1 & 1 & -6 \end{bmatrix},\quad R = \begin{bmatrix} 1 & 0 & -3 \\ 0 & 1 & -3 \\ 0 & 0 & 0 \end{bmatrix}$

## Hint

The rank of $A$ equals the rank of $R$, which is the number of nonzero rows, and Formula (4) is $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$.

## Solution

**a.** $R$ has two nonzero rows, so $\operatorname{rank}(A) = 2$. Since $n = 3$, $\operatorname{nullity}(A) = 3 - 2 = 1$.

**b.** Formula (4) reads $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$, and here $2 + 1 = 3 = n$.

**c.** $R$ has 2 leading 1's, so there are 2 leading variables and $3 - 2 = 1$ parameter.
