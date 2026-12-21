---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 9
question_label: "4.4 Exercise 12"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Under what conditions is a set with one vector linearly independent?

## Hint

Apply the definition to $c\mathbf{v} = \mathbf{0}$.

## Solution

A set $\{\mathbf{v}\}$ is linearly independent exactly when $\mathbf{v} \neq \mathbf{0}$. Indeed, $c\mathbf{v} = \mathbf{0}$ has only the trivial solution $c = 0$ when $\mathbf{v} \neq \mathbf{0}$, since then some component of $\mathbf{v}$ is nonzero and forces $c = 0$. If $\mathbf{v} = \mathbf{0}$, every scalar $c$ solves $c\mathbf{v} = \mathbf{0}$, so the set is linearly dependent.
