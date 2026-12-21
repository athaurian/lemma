---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q047"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 47
question_label: "4.9 Exercise T2"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

T2. Sylvester's inequality states that if $A$ and $B$ are $n \times n$ matrices with rank $r_A$ and $r_B$, respectively, then the rank $r_{AB}$ of $AB$ satisfies the inequality
$$r_A + r_B - n \le r_{AB} \le \min(r_A, r_B)$$
where $\min(r_A, r_B)$ denotes the smaller of $r_A$ and $r_B$ or their common value if the two ranks are the same. Use your technology utility to confirm this result for some matrices of your choice.

## Hint

Pick small matrices with known ranks, compute $AB$ and its rank, and compare the three numbers $r_A + r_B - n$, $r_{AB}$ and $\min(r_A, r_B)$.

## Solution

Take $n = 3$ and
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix},\qquad B = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}.$$
Here $r_A = 2$ and $r_B = 2$, and
$$AB = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix},$$
so $r_{AB} = 2$. The inequality reads
$$2 + 2 - 3 = 1 \le 2 \le \min(2, 2) = 2,$$
which holds.

For a case where the lower bound is attained, take $n = 2$,
$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix},\qquad B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}.$$
Then $r_A = r_B = 1$ and $AB = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, so $r_{AB} = 0$ and
$$1 + 1 - 2 = 0 \le 0 \le \min(1, 1) = 1.$$
Both examples confirm Sylvester's inequality.
