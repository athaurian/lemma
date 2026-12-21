---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q044"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 44
question_label: "4.9 Exercise 44"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

44. Prove: (q) implies (b) in Theorem 4.9.8.

In Theorem 4.9.8 the statements include: (b) $A\mathbf{x} = \mathbf{0}$ has only the trivial solution, and (q) the orthogonal complement of the row space of $A$ is $\{\mathbf{0}\}$.

## Hint

Use part (a) of Theorem 4.9.7, which identifies the null space of $A$ with the orthogonal complement of the row space.

## Solution

Assume (q): the orthogonal complement of the row space of $A$ is $\{\mathbf{0}\}$.

By Theorem 4.9.7(a), the null space of $A$ is the orthogonal complement of the row space of $A$. Hence the assumption says exactly that the null space of $A$ is $\{\mathbf{0}\}$.

The null space consists of all solutions of $A\mathbf{x} = \mathbf{0}$. If it is $\{\mathbf{0}\}$, then $A\mathbf{x} = \mathbf{0}$ has only the trivial solution $\mathbf{x} = \mathbf{0}$, which is statement (b).
