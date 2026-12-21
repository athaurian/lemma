---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 65
question_label: "8.1 Exercise 1"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q65.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, suppose that $T$ is a mapping whose domain is the vector space $M_{22}$. In each part, determine whether $T$ is a linear transformation, and if so, find its kernel.

a. $T(A) = A^{2}$

b. $T(A) = \operatorname{tr}(A)$

c. $T(A) = A + A^{T}$

## Hint

Test $T(kA) = kT(A)$ and $T(A+B) = T(A)+T(B)$, and for a linear $T$ solve $T(A) = 0$.

## Solution

**a. Not linear.** For $A = I$, $T(2I) = (2I)^{2} = 4I$ while $2T(I) = 2I$.

**b. Linear.** The trace satisfies $\operatorname{tr}(A+B) = \operatorname{tr}(A)+\operatorname{tr}(B)$ and $\operatorname{tr}(kA) = k\operatorname{tr}(A)$. Its kernel is $\{A : \operatorname{tr}(A) = 0\} = \left\{\begin{bmatrix} a & b \\ c & -a \end{bmatrix}\right\}$, which has basis
$$\left\{\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}, \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}\right\}.$$

**c. Linear.** $T(A+B) = (A+B)+(A+B)^{T} = A+B+A^{T}+B^{T} = T(A)+T(B)$ and $T(kA) = kA+kA^{T} = kT(A)$. The kernel is the set of skew-symmetric matrices $A^{T} = -A$, that is, $\left\{\begin{bmatrix} 0 & t \\ -t & 0 \end{bmatrix}\right\}$, which has basis $\left\{\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}\right\}$.
