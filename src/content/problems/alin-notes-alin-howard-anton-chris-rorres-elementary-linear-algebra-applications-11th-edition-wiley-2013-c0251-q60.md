---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 60
question_label: "4.8 Exercise 29"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $k \neq 0$, then $A$ and $kA$ have the same rank.

## Hint

Compare row spaces: multiplying every row by a nonzero constant does not change the span.

## Solution

Let $A$ have rows $\mathbf{r}_1, \ldots, \mathbf{r}_m$, so $kA$ has rows $k\mathbf{r}_1, \ldots, k\mathbf{r}_m$.

Every row of $kA$ is a linear combination of rows of $A$, so $\operatorname{row}(kA) \subseteq \operatorname{row}(A)$. Conversely, since $k \neq 0$, each $\mathbf{r}_i = \tfrac{1}{k}(k\mathbf{r}_i)$ is a linear combination of rows of $kA$, so $\operatorname{row}(A) \subseteq \operatorname{row}(kA)$.

Hence $\operatorname{row}(kA) = \operatorname{row}(A)$, and the rank, which is the dimension of the row space, is the same for both matrices. $\blacksquare$
