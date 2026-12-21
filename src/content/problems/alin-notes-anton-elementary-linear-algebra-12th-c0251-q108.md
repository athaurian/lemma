---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 108
question_label: "4.7 Exercise 13"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $P$ is the transition matrix from a basis $B'$ to a basis $B$, and $Q$ is the transition matrix from $B$ to a basis $C$, what is the transition matrix from $B'$ to $C$? What is the transition matrix from $C$ to $B'$?

## Hint

Chain the coordinate changes: $[\mathbf{v}]_C = Q[\mathbf{v}]_B = QP[\mathbf{v}]_{B'}$.

## Solution

Since $[\mathbf{v}]_B = P[\mathbf{v}]_{B'}$ and $[\mathbf{v}]_C = Q[\mathbf{v}]_B$,
$$[\mathbf{v}]_C = QP[\mathbf{v}]_{B'},$$
so the transition matrix from $B'$ to $C$ is $QP$. The transition matrix from $C$ to $B'$ is its inverse,
$$(QP)^{-1} = P^{-1}Q^{-1}.$$
