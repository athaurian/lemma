---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 107
question_label: "4.7 Exercise 12"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q107.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $B_1$, $B_2$, and $B_3$ are bases for $\mathbb{R}^2$, and if
$$P_{B_1 \to B_2} = \begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix} \quad \text{and} \quad P_{B_2 \to B_3} = \begin{bmatrix} 7 & 2 \\ 4 & -1 \end{bmatrix},$$
then $P_{B_3 \to B_1} = $ \_\_\_\_\_\_.

## Hint

Compose the transitions: $P_{B_1 \to B_3} = P_{B_2 \to B_3}P_{B_1 \to B_2}$, then invert.

## Solution

First
$$P_{B_1 \to B_3} = P_{B_2 \to B_3}P_{B_1 \to B_2} = \begin{bmatrix} 7 & 2 \\ 4 & -1 \end{bmatrix}\begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix} = \begin{bmatrix} 31 & 11 \\ 7 & 2 \end{bmatrix}.$$
Then
$$P_{B_3 \to B_1} = \left(P_{B_1 \to B_3}\right)^{-1} = \begin{bmatrix} -\frac{2}{15} & \frac{11}{15} \\ \frac{7}{15} & -\frac{31}{15} \end{bmatrix}.$$
