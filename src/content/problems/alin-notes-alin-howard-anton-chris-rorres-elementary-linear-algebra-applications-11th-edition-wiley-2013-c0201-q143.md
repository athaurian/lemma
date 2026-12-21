---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 143
question_label: "29"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 221)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that $\mathbb{R}^\infty$ is an infinite-dimensional vector space.

## Hint

Exhibit arbitrarily large linearly independent sets, for example the standard unit sequences $\mathbf{e}_1, \mathbf{e}_2, \ldots$

## Solution

Consider the standard unit sequences $\mathbf{e}_1 = (1, 0, 0, \ldots)$, $\mathbf{e}_2 = (0, 1, 0, \ldots)$, and so on. Any finite subset of them is linearly independent: if $c_{i_1}\mathbf{e}_{i_1} + \cdots + c_{i_r}\mathbf{e}_{i_r} = \mathbf{0}$, then looking at component $i_j$ gives $c_{i_j} = 0$.

If $\mathbb{R}^\infty$ were finite-dimensional with dimension $n$, then by Theorem 4.5.2(a) no set of more than $n$ vectors could be linearly independent. But $\{\mathbf{e}_1, \ldots, \mathbf{e}_{n+1}\}$ is linearly independent, a contradiction. Hence $\mathbb{R}^\infty$ is infinite-dimensional.
