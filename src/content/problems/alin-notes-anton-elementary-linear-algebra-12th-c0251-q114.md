---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 114
question_label: "4.7 Exercise 19"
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

If $[\mathbf{w}]_B = \mathbf{w}$ holds for all vectors $\mathbf{w}$ in $\mathbb{R}^n$, what can you say about the basis $B$?

## Hint

Apply the condition to the basis vectors themselves.

## Solution

$B$ must be the standard basis $\{\mathbf{e}_1, \ldots, \mathbf{e}_n\}$.

Indeed, for a basis vector $\mathbf{b}_i$ the condition gives $[\mathbf{b}_i]_B = \mathbf{b}_i$. But $[\mathbf{b}_i]_B = \mathbf{e}_i$ by definition. Hence $\mathbf{b}_i = \mathbf{e}_i$ for every $i$. Conversely, for the standard basis $[\mathbf{w}]_S = \mathbf{w}$ holds for every $\mathbf{w}$.
