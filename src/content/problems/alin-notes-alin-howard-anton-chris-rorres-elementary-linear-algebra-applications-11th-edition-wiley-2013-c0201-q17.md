---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the set of all points in $\mathbb{R}^2$ lying on a line is a vector space with respect to the standard operations of vector addition and scalar multiplication if and only if the line passes through the origin.

## Hint

A subspace must contain the zero vector. Conversely, a line through the origin is the set of all multiples of one direction vector.

## Solution

Let $L$ be a line in $\mathbb{R}^2$.

If $L$ passes through the origin, then either $L = \{\mathbf{0}\}$ or $L = \{t\mathbf{u}_0 : t \in \mathbb{R}\}$ for a fixed nonzero vector $\mathbf{u}_0$. In the first case $L$ is the zero subspace. In the second, $t\mathbf{u}_0 + s\mathbf{u}_0 = (t + s)\mathbf{u}_0 \in L$ and $k(t\mathbf{u}_0) = (kt)\mathbf{u}_0 \in L$, so $L$ is closed under both operations and is a subspace of $\mathbb{R}^2$, hence a vector space.

Conversely, if $L$ is a vector space under the standard operations, then it contains a zero vector, which must be the zero vector $(\mathbf{0})$ of $\mathbb{R}^2$. Hence the origin lies on $L$, that is, the line passes through the origin.
