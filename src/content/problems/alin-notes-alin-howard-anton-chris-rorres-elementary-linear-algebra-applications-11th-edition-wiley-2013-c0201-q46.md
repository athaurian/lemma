---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 46
question_label: "12"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q46.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $\mathbf{v}_1 = (2, 1, 0, 3)$, $\mathbf{v}_2 = (3, -1, 5, 2)$, and $\mathbf{v}_3 = (-1, 0, 2, 1)$. Which of the following vectors are in $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$?

(a) $(2, 3, -7, 3)$

(b) $(0, 0, 0, 0)$

(c) $(1, 1, 1, 1)$

(d) $(-4, 6, -13, 4)$

## Hint

A vector $\mathbf{b}$ is in the span exactly when the system with columns $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ and right side $\mathbf{b}$ is consistent.

## Solution

Row-reduce the augmented matrix with columns $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{b}$ for each part.

(a) Consistent, with solution $c_1 = 2$, $c_2 = -1$, $c_3 = -1$: $(2, 3, -7, 3) = 2\mathbf{v}_1 - \mathbf{v}_2 - \mathbf{v}_3$. In the span.

(b) $(0, 0, 0, 0) = 0\mathbf{v}_1 + 0\mathbf{v}_2 + 0\mathbf{v}_3$. In the span.

(c) Inconsistent: the row reduction produces a row such as $(0, 0, 0 \mid 1)$. Not in the span.

(d) Consistent, with solution $c_1 = 3$, $c_2 = -3$, $c_3 = 1$: $(-4, 6, -13, 4) = 3\mathbf{v}_1 - 3\mathbf{v}_2 + \mathbf{v}_3$. In the span.
