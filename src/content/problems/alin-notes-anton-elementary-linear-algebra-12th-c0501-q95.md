---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q95.py"
references:
  - kind: problem
    label: "Exercise 23"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q94"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 522)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) It can be shown that for any real number $c$, the vectors

$$1, \quad x - c, \quad \frac{(x - c)^2}{2!}, \ldots, \frac{(x - c)^n}{n!}$$

form a basis for $P_n$. Find the matrix for the differentiation operator of Exercise 23 with respect to this basis.

## Hint

Differentiate the $k$-th basis vector: $D\left(\frac{(x-c)^k}{k!}\right) = \frac{(x-c)^{k-1}}{(k-1)!}$.

## Solution

For $k \ge 1$,

$$D\left(\frac{(x - c)^k}{k!}\right) = \frac{k(x - c)^{k-1}}{k!} = \frac{(x - c)^{k-1}}{(k - 1)!},$$

which is the previous basis vector, and $D(1) = 0$. Hence each basis vector maps to its predecessor, so the matrix has $1$'s on the superdiagonal and zeros elsewhere:

$$\begin{bmatrix} 0 & 1 & 0 & \cdots & 0 \\ 0 & 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \vdots & & \vdots \\ 0 & 0 & 0 & \cdots & 1 \\ 0 & 0 & 0 & \cdots & 0 \end{bmatrix}.$$

It is the same as the matrix in Exercise 23, as expected, since the two bases are both "monomial-type" bases.
