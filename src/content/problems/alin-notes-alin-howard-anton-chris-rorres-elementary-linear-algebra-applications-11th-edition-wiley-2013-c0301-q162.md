---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q162"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 339 / book p. 325)"
rubric_files: []
has_diagram: false
---

## Problem

28. Show that if $A$ is a real $n \times n$ matrix and $\mathbf{x}$ is a column vector in $C^n$, then $\operatorname{Re}(A\mathbf{x}) = A(\operatorname{Re}(\mathbf{x}))$ and $\operatorname{Im}(A\mathbf{x}) = A(\operatorname{Im}(\mathbf{x}))$.

## Hint

Write $\mathbf{x} = \mathbf{p} + i\mathbf{q}$ with $\mathbf{p} = \operatorname{Re}(\mathbf{x})$ and $\mathbf{q} = \operatorname{Im}(\mathbf{x})$, and use that the entries of $A$ are real.

## Solution

Write $\mathbf{x} = \mathbf{p} + i\mathbf{q}$, where $\mathbf{p} = \operatorname{Re}(\mathbf{x})$ and $\mathbf{q} = \operatorname{Im}(\mathbf{x})$ are real column vectors. Since $A$ has real entries $a_{ij}$, the $i$-th component of $A\mathbf{x}$ is

$$(A\mathbf{x})_i = \sum_{j=1}^{n} a_{ij}(p_j + iq_j) = \sum_{j=1}^{n} a_{ij}p_j + i\sum_{j=1}^{n} a_{ij}q_j = (A\mathbf{p})_i + i(A\mathbf{q})_i.$$

The real and imaginary parts of $(A\mathbf{x})_i$ are therefore $(A\mathbf{p})_i$ and $(A\mathbf{q})_i$, which proves

$$\operatorname{Re}(A\mathbf{x}) = A\mathbf{p} = A(\operatorname{Re}(\mathbf{x})), \qquad \operatorname{Im}(A\mathbf{x}) = A\mathbf{q} = A(\operatorname{Im}(\mathbf{x})).$$
