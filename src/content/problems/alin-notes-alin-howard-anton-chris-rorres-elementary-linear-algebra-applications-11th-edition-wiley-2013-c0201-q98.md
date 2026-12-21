---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 98
question_label: "26"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $S = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is a linearly dependent set of vectors in a vector space $V$, and $\mathbf{v}_4$ is any vector in $V$ that is not in $S$, then $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\}$ is also linearly dependent.

## Hint

Extend the nontrivial dependence among $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ with coefficient zero on $\mathbf{v}_4$.

## Solution

Since $S$ is linearly dependent, there are scalars $c_1, c_2, c_3$, not all zero, with
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}.$$
Then
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 + 0\mathbf{v}_4 = \mathbf{0}$$
is a nontrivial linear combination of the four vectors, so $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\}$ is linearly dependent.
