---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 535 / book p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : R^n \to R^m$ be a linear transformation whose standard matrix $A$ has the singular value decomposition $A = U\Sigma V^T$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\}$ and $B' = \{\mathbf{u}_1, \mathbf{u}_2, \dots, \mathbf{u}_m\}$ be the column vectors of $V$ and $U$, respectively. Prove that $\Sigma = [T]_{B',B}$.

## Hint

Use $T(\mathbf{x}) = A\mathbf{x}$ and $A\mathbf{v}_j = U\Sigma V^T\mathbf{v}_j$.

## Solution

Since $V$ is orthogonal, $V^T\mathbf{v}_j = \mathbf{e}_j$, so
$$T(\mathbf{v}_j) = A\mathbf{v}_j = U\Sigma V^T\mathbf{v}_j = U\Sigma\mathbf{e}_j.$$
The vector $\Sigma\mathbf{e}_j$ is the $j$-th column of $\Sigma$, which has $\sigma_j$ in position $j$ (and is zero when $j$ exceeds the number of singular values). Hence
$$T(\mathbf{v}_j) = \sigma_j \mathbf{u}_j,$$
and the coordinate vector of $T(\mathbf{v}_j)$ relative to $B'$ is $\sigma_j \mathbf{e}_j$. These are exactly the columns of $\Sigma$, so
$$[T]_{B',B} = \Sigma.$$
