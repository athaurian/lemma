---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 149
question_label: "4.8 Exercise 30"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q149.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 289 / book p. 275)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a $3 \times 3$ matrix whose null space is

a. a point. b. a line. c. a plane.

## Hint

The null space of a $3 \times 3$ matrix has dimension $3 - \operatorname{rank}(A)$, so choose matrices of rank $3$, $2$, and $1$.

## Solution

**a.** A matrix of rank $3$, for example the identity:
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix},$$
has null space $\{\mathbf{0}\}$, a point.

**b.** A matrix of rank $2$:
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$
whose null space is the $z$-axis, a line.

**c.** A matrix of rank $1$:
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$
whose null space is the $yz$-plane, a plane.
