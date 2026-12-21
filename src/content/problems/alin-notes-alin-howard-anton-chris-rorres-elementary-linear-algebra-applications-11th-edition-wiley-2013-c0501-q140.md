---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 9 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch9sup"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 539 / book p. 525)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ has rank $1$, then there exists a scalar $k$ such that $A^2 = kA$.

## Hint

A rank 1 matrix can be written as $A = \mathbf{u}\mathbf{v}^T$ with nonzero vectors $\mathbf{u}$ and $\mathbf{v}$.

## Solution

If $\operatorname{rank}(A) = 1$, then every column of $A$ is a multiple of one nonzero column $\mathbf{u}$, so $A = \mathbf{u}\mathbf{v}^T$ for some nonzero row vector $\mathbf{v}^T$. Then
\[A^2 = (\mathbf{u}\mathbf{v}^T)(\mathbf{u}\mathbf{v}^T) = \mathbf{u}(\mathbf{v}^T\mathbf{u})\mathbf{v}^T = (\mathbf{v}^T\mathbf{u})\,(\mathbf{u}\mathbf{v}^T) = kA,\]
where $k = \mathbf{v}^T\mathbf{u}$ is a scalar. Note also that $k = \operatorname{tr}(A)$, since $\operatorname{tr}(\mathbf{u}\mathbf{v}^T) = \mathbf{v}^T\mathbf{u}$.
