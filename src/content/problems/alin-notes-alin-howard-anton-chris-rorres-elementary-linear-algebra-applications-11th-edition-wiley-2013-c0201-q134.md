---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 134
question_label: "20"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files: []
has_diagram: false
---

## Problem

In any vector space a set that contains the zero vector must be linearly dependent. Explain why this is so.

## Hint

Write a nontrivial combination equal to zero using the zero vector.

## Solution

Let $S = \{\mathbf{v}_1, \ldots, \mathbf{v}_r, \mathbf{0}\}$ contain the zero vector. Then
$$0\mathbf{v}_1 + \cdots + 0\mathbf{v}_r + 1\cdot\mathbf{0} = \mathbf{0}$$
is a linear combination equal to the zero vector in which the coefficient of $\mathbf{0}$ is $1 \neq 0$. So there is a nontrivial dependence, and $S$ is linearly dependent.
