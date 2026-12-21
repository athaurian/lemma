---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Show that multiplication by

$$A = \begin{bmatrix} 3 & 1 \\ 6 & 2 \end{bmatrix}$$

maps each point in the plane onto the line $y = 2x$.

(b) It follows from part (a) that the noncollinear points $(1, 0), (0, 1), (-1, 0)$ are mapped onto a line. Does this violate part (e) of Theorem 8.6.1?

## Hint

Compute $A(x, y)$ and observe that the second component is twice the first. For (b), check whether $A$ satisfies the hypothesis of the theorem.

## Solution

(a) For any $(x, y)$,

$$A\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3x + y \\ 6x + 2y \end{bmatrix} = \begin{bmatrix} 3x + y \\ 2(3x + y) \end{bmatrix},$$

which lies on $y = 2x$.

(b) No. The three points map to $(3, 6), (1, 2), (-3, -6)$, all on $y = 2x$. Theorem 8.6.1(e) applies only to multiplication by an invertible matrix, and this $A$ is not invertible since $\det(A) = 6 - 6 = 0$. Thus there is no contradiction.
