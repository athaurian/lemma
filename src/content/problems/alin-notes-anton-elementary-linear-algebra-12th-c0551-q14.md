---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 14
question_label: "9.4 Exercise 14"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
references:
  - kind: theorem
    label: "Theorem 9.4.1"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 547
    excerpt: "If $A$ is an $m \\times n$ matrix, then: (a) $A$ and $A^T A$ have the same null space. (b) $A$ and $A^T A$ have the same row space. (c) $A^T$ and $A^T A$ have the same column space. (d) $A$ and $A^T A$ have the same rank."
has_diagram: false
has_illegible: false
---

## Problem

Prove part ($d$) of Theorem 9.4.1 by using part ($a$) of the theorem and the fact that $A$ and $A^T A$ have $n$ columns.

## Hint

Part ($d$) claims $A$ and $A^T A$ have the same rank. Both matrices have $n$ columns, so rank-nullity turns equal nullities into equal ranks.

## Solution

Part ($a$) of Theorem 9.4.1 states that $A$ and $A^T A$ have the same null space, hence
$$
\dim N(A) = \dim N(A^T A).
$$
Both $A$ and $A^T A$ have $n$ columns, so the rank-nullity theorem gives
$$
\operatorname{rank}(A) = n - \dim N(A) = n - \dim N(A^T A) = \operatorname{rank}(A^T A).
$$
This proves part ($d$): $A$ and $A^T A$ have the same rank.
