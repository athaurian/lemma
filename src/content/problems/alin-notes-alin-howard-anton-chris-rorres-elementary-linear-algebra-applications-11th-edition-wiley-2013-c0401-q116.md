---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

26. Prove: If
$$\{\mathbf{u}_1, \mathbf{u}_2, \dots, \mathbf{u}_n\}$$
is an orthonormal basis for $R^n$, and if $A$ can be expressed as
$$A = c_1\mathbf{u}_1\mathbf{u}_1^T + c_2\mathbf{u}_2\mathbf{u}_2^T + \cdots + c_n\mathbf{u}_n\mathbf{u}_n^T$$
then $A$ is symmetric and has eigenvalues $c_1, c_2, \dots, c_n$.

## Hint

Use $(\mathbf{u}\mathbf{u}^T)^T = \mathbf{u}\mathbf{u}^T$ for symmetry, and compute $A\mathbf{u}_j$ using $\mathbf{u}_i^T\mathbf{u}_j = 0$ for $i \neq j$ and $= 1$ for $i = j$.

## Solution

Symmetry:
$$A^T = c_1\mathbf{u}_1\mathbf{u}_1^T + \cdots + c_n\mathbf{u}_n\mathbf{u}_n^T = A$$
because each $\mathbf{u}_i\mathbf{u}_i^T$ is symmetric.

Now fix $j$. Since the basis is orthonormal, $\mathbf{u}_i^T\mathbf{u}_j = 0$ for $i \neq j$ and $\mathbf{u}_j^T\mathbf{u}_j = 1$, so
$$A\mathbf{u}_j = \sum_{i=1}^n c_i\mathbf{u}_i(\mathbf{u}_i^T\mathbf{u}_j) = c_j\mathbf{u}_j.$$
Thus each $\mathbf{u}_j$ is an eigenvector with eigenvalue $c_j$, and since the $\mathbf{u}_j$ form a basis these are all the eigenvalues.
