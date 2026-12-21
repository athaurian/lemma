---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 109
question_label: "TF(e)"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(h) determine whether the statement is true or false, and justify your answer.

(e) If $\mathbf{v}_1, \ldots, \mathbf{v}_n$ are linearly dependent nonzero vectors, then at least one vector $\mathbf{v}_k$ is a unique linear combination of $\mathbf{v}_1, \ldots, \mathbf{v}_{k-1}$.

## Hint

Take the first index $k$ at which a dependence with a nonzero coefficient appears.

## Solution

**True.** Because the set is dependent, there are scalars $c_1, \ldots, c_n$, not all zero, with $\sum c_i\mathbf{v}_i = \mathbf{0}$. Let $k$ be the largest index with $c_k \neq 0$. Then
$$\mathbf{v}_k = -\frac{1}{c_k}\sum_{i<k} c_i\mathbf{v}_i,$$
so $\mathbf{v}_k$ is a linear combination of the preceding vectors. The expression is unique because $\mathbf{v}_1, \ldots, \mathbf{v}_{k-1}$ are linearly independent (otherwise a smaller index would have a nontrivial dependence among the nonzero vectors).
