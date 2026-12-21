---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 58
question_label: "24"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 202)"
rubric_files: []
has_diagram: false
---

## Problem

Prove Theorem 4.2.6.

## Hint

For the forward direction, each vector of one set lies in its span, hence in the other span. For the reverse direction, compare spans as smallest subspaces.

## Solution

Theorem 4.2.6: If $S = \{\mathbf{v}_1, \ldots, \mathbf{v}_r\}$ and $S' = \{\mathbf{w}_1, \ldots, \mathbf{w}_k\}$ are nonempty sets in a vector space $V$, then $\operatorname{span}(S) = \operatorname{span}(S')$ if and only if each vector in $S$ is a linear combination of those in $S'$ and each vector in $S'$ is a linear combination of those in $S$.

Proof. Suppose first that $\operatorname{span}(S) = \operatorname{span}(S')$. Each $\mathbf{v}_i \in S$ lies in $\operatorname{span}(S)$, hence in $\operatorname{span}(S')$, so it is a linear combination of the vectors in $S'$. Symmetrically, each $\mathbf{w}_j$ is a linear combination of the vectors in $S$.

Conversely, suppose each vector in $S$ is a linear combination of those in $S'$, and each vector in $S'$ is a linear combination of those in $S$. Any linear combination of vectors in $S$ is then a linear combination of vectors in $S'$, so $\operatorname{span}(S) \subseteq \operatorname{span}(S')$. The reverse inclusion is symmetric, so the two spans are equal. $\blacksquare$
