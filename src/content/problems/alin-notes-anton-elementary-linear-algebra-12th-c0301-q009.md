---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q009"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 9
question_label: "4.9 Exercise 9"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, use the information in the table to:

i. find the dimensions of the row space of $A$, column space of $A$, null space of $A$, and null space of $A^T$

ii. determine whether the linear system $A\mathbf{x} = \mathbf{b}$ is consistent

iii. find the number of parameters in the general solution of each system in (ii) that is consistent.

| | (a) | (b) | (c) | (d) | (e) | (f) | (g) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Size of $A$ | $3 \times 3$ | $3 \times 3$ | $3 \times 3$ | $5 \times 9$ | $5 \times 9$ | $4 \times 4$ | $6 \times 2$ |
| $\operatorname{rank}(A)$ | 3 | 2 | 1 | 2 | 2 | 0 | 2 |
| $\operatorname{rank}[A \mid \mathbf{b}]$ | 3 | 3 | 1 | 2 | 3 | 0 | 2 |

## Hint

Use the facts that the row and column spaces both have dimension $\operatorname{rank}(A)$, that the nullity is $n - \operatorname{rank}(A)$ and the left nullity is $m - \operatorname{rank}(A)$, and that $A\mathbf{x} = \mathbf{b}$ is consistent exactly when $\operatorname{rank}(A) = \operatorname{rank}[A \mid \mathbf{b}]$.

## Solution

Write $m \times n$ for the size, $r = \operatorname{rank}(A)$, and $r' = \operatorname{rank}[A \mid \mathbf{b}]$. Then
$$\dim(\text{row space}) = \dim(\text{column space}) = r,\qquad \dim(\text{null space}) = n - r,\qquad \dim(\text{null space of } A^T) = m - r.$$
The system is consistent iff $r = r'$, and when it is, the general solution has $n - r$ parameters.

**(a)** $3 \times 3$, $r = 3$, $r' = 3$. Dimensions: $3, 3, 0, 0$. Consistent, with $0$ parameters.

**(b)** $3 \times 3$, $r = 2$, $r' = 3$. Dimensions: $2, 2, 1, 1$. Since $r \ne r'$, the system is inconsistent.

**(c)** $3 \times 3$, $r = 1$, $r' = 1$. Dimensions: $1, 1, 2, 2$. Consistent, with $2$ parameters.

**(d)** $5 \times 9$, $r = 2$, $r' = 2$. Dimensions: $2, 2, 7, 3$. Consistent, with $7$ parameters.

**(e)** $5 \times 9$, $r = 2$, $r' = 3$. Dimensions: $2, 2, 7, 3$. Since $r \ne r'$, the system is inconsistent.

**(f)** $4 \times 4$, $r = 0$, $r' = 0$. Dimensions: $0, 0, 4, 4$. Consistent, with $4$ parameters.

**(g)** $6 \times 2$, $r = 2$, $r' = 2$. Dimensions: $2, 2, 0, 4$. Consistent, with $0$ parameters.
