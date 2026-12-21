---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 72
question_label: "T3"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q72.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 202)"
rubric_files: []
has_diagram: false
---

## Problem

For the vectors that follow, determine whether
$$\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\} = \operatorname{span}\{\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3\}$$
$$\mathbf{v}_1 = (-1, 2, 0, 1, 3), \quad \mathbf{v}_2 = (7, 4, 6, -3, 1), \quad \mathbf{v}_3 = (-5, 3, 1, 2, 4)$$
$$\mathbf{w}_1 = (-6, 5, 1, 3, 7), \quad \mathbf{w}_2 = (6, 6, 6, -2, 4), \quad \mathbf{w}_3 = (2, 7, 7, -1, 5)$$

## Hint

Check that each set lies in the span of the other, for example by comparing ranks of the corresponding $5 \times 3$ matrices.

## Solution

Form the $5 \times 3$ matrices $V = [\mathbf{v}_1|\mathbf{v}_2|\mathbf{v}_3]$ and $W = [\mathbf{w}_1|\mathbf{w}_2|\mathbf{w}_3]$. Both have rank 3, and each column of $W$ is a linear combination of the columns of $V$ (and conversely). Since $\operatorname{rank}(V) = \operatorname{rank}(V|W)$ and $\operatorname{rank}(W) = \operatorname{rank}(W|V)$, the two spans coincide.
