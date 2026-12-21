---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

33. Prove that if $B$ is obtained from $A$ by performing a sequence of elementary row operations, then there is a second sequence of elementary row operations, which when applied to $B$ recovers $A$.

## Hint

Each elementary row operation has an inverse of the same kind.

## Solution

Each elementary row operation is reversible by an operation of the same type:
- multiplying row $i$ by $c\neq0$ is undone by multiplying row $i$ by $1/c$;
- interchanging rows $i$ and $j$ is undone by interchanging them again;
- adding $c$ times row $i$ to row $j$ is undone by adding $-c$ times row $i$ to row $j$.

If $B$ results from $A$ by operations $o_1,o_2,\ldots,o_k$ in that order, then applying the inverse operations $o_k^{-1},\ldots,o_2^{-1},o_1^{-1}$ to $B$ recovers $A$.
