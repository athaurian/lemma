---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q170"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q170.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-26, suppose that $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}) = 3$. Find

25. (a) $\mathbf{u}\cdot(\mathbf{w}\times\mathbf{v})$

(b) $(\mathbf{v}\times\mathbf{w})\cdot\mathbf{u}$

(c) $\mathbf{w}\cdot(\mathbf{u}\times\mathbf{v})$

## Hint

Swapping two vectors in a scalar triple product changes its sign; a cyclic permutation leaves it unchanged.

## Solution

(a) $\mathbf{w}\times\mathbf{v} = -(\mathbf{v}\times\mathbf{w})$, so $\mathbf{u}\cdot(\mathbf{w}\times\mathbf{v}) = -3$.

(b) The dot product is symmetric: $(\mathbf{v}\times\mathbf{w})\cdot\mathbf{u} = \mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}) = 3$.

(c) $\mathbf{w}\cdot(\mathbf{u}\times\mathbf{v})$ is a cyclic permutation of $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})$, so it equals $3$.
