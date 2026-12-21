---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

31. Prove the equivalence of statements (a) and (c) that are given in Theorem 7.1.1.

Theorem 7.1.1: The following are equivalent for an $n \times n$ matrix $A$.
(a) $A$ is orthogonal.
(c) The column vectors of $A$ form an orthonormal set in $R^n$ with the Euclidean inner product.

## Hint

The $(i,j)$ entry of $A^TA$ is the dot product of the $i$-th and $j$-th columns.

## Solution

Let $\mathbf{c}_1, \dots, \mathbf{c}_n$ be the columns of $A$. The $(i,j)$ entry of $A^TA$ is $\mathbf{c}_i \cdot \mathbf{c}_j$ (the $i$-th row of $A^T$ is $\mathbf{c}_i^T$).

$A$ is orthogonal exactly when $A^TA = I$, which happens exactly when $\mathbf{c}_i \cdot \mathbf{c}_j = 1$ for $i = j$ and $\mathbf{c}_i \cdot \mathbf{c}_j = 0$ for $i \neq j$. That is exactly the statement that the column vectors form an orthonormal set. Hence (a) and (c) are equivalent.
