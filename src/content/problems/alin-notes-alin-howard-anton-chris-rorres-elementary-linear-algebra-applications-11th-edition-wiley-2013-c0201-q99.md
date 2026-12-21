---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 99
question_label: "27"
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

Prove that if $S = \{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r\}$ is a linearly dependent set of vectors in a vector space $V$, and if $\mathbf{v}_{r+1}, \ldots, \mathbf{v}_n$ are any vectors in $V$ that are not in $S$, then $\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r, \mathbf{v}_{r+1}, \ldots, \mathbf{v}_n\}$ is also linearly dependent.

## Hint

Use the nontrivial dependence on $S$ and set the remaining coefficients to zero.

## Solution

Because $S$ is linearly dependent, there are scalars $c_1, \ldots, c_r$, not all zero, with
$$c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r = \mathbf{0}.$$
Then
$$c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r + 0\mathbf{v}_{r+1} + \cdots + 0\mathbf{v}_n = \mathbf{0}$$
is a nontrivial linear combination of the enlarged set, so that set is linearly dependent.
