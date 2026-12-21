---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 30
question_label: "Chapter 5 Supplementary Exercise 7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q30.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In advanced linear algebra, one proves the Cayley–Hamilton Theorem, which states that a square matrix $A$ satisfies its characteristic equation; that is, if

$$c_0 + c_1\lambda + c_2\lambda^2 + \cdots + c_{n-1}\lambda^{n-1} + \lambda^n = 0$$

is the characteristic equation of $A$, then

$$c_0I + c_1A + c_2A^2 + \cdots + c_{n-1}A^{n-1} + A^n = 0.$$

Verify this result for

a. $A = \begin{bmatrix} 3 & 6 \\ 1 & 2 \end{bmatrix}$

b. $A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & -3 & 3 \end{bmatrix}$

## Hint

Compute the characteristic polynomial first, then substitute $A$ into it.

## Solution

a. $\det(\lambda I - A) = (\lambda-3)(\lambda-2)-6 = \lambda^2-5\lambda$, so $c_0 = 0$, $c_1 = -5$. Since

$$A^2 = \begin{bmatrix} 15 & 30 \\ 5 & 10 \end{bmatrix} = 5A,$$

we get $A^2 - 5A = 0$.

b. $\det(\lambda I - A) = \lambda^3 - 3\lambda^2 + 3\lambda - 1 = (\lambda-1)^3$, so the claim is $A^3 - 3A^2 + 3A - I = 0$. Direct computation gives

$$A^2 = \begin{bmatrix} 0 & 0 & 1 \\ 1 & -3 & 3 \\ 3 & -8 & 6 \end{bmatrix}, \quad A^3 = \begin{bmatrix} 1 & -3 & 3 \\ 3 & -8 & 6 \\ 6 & -15 & 10 \end{bmatrix}$$

and indeed $A^3 - 3A^2 + 3A - I = 0$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q30.py` checks both identities.
