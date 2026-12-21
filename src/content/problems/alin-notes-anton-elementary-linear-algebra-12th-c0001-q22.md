---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Explain why each of the three elementary row operations does not affect the solution set of a linear system.

## Hint

Show that each operation is reversible: the original system can be recovered from the new one by an operation of the same kind.

## Solution

Each operation replaces the system by one whose equations are consequences of the originals, and each has an inverse of the same type, so the two systems imply each other.

1. Multiplying an equation by a nonzero constant $c$: every solution of the old system satisfies the new equation, and multiplying back by $1/c$ recovers the old one.
2. Interchanging two equations: the set of equations is unchanged, only their order.
3. Adding $c$ times one equation to another: a solution of the old system satisfies the new equation because it is a sum of true equations, and subtracting $c$ times the untouched equation recovers the old system.

Since solutions are preserved in both directions, the solution set is unchanged.
