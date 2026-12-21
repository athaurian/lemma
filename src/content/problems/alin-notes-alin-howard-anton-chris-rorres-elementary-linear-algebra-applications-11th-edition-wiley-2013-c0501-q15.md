---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

Let $C$ and $D$ be $m \times n$ matrices, and let $B = \{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\}$ be a basis for a vector space $V$. Prove that if $C[\mathbf{x}]_B = D[\mathbf{x}]_B$ for all $\mathbf{x}$ in $V$, then $C = D$.

## Hint

Choose $\mathbf{x}$ to be each basis vector in turn.

## Solution

For $\mathbf{x} = \mathbf{v}_j$ the coordinate vector is $[\mathbf{v}_j]_B = \mathbf{e}_j$, the $j$-th standard unit vector. The hypothesis gives
$$C\mathbf{e}_j = D\mathbf{e}_j \quad \text{for } j = 1, 2, \dots, n.$$
But $C\mathbf{e}_j$ is the $j$-th column of $C$ and $D\mathbf{e}_j$ is the $j$-th column of $D$. All corresponding columns agree, so $C = D$.
