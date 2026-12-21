---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

2. Prove: If $\langle \mathbf{u}, \mathbf{v}\rangle$ is the Euclidean inner product on $R^n$, and if $A$ is an $n \times n$ matrix, then
$$\langle \mathbf{u}, A\mathbf{v}\rangle = \langle A^T\mathbf{u}, \mathbf{v}\rangle$$
[Hint: Use the fact that $\langle \mathbf{u}, \mathbf{v}\rangle = \mathbf{u} \cdot \mathbf{v} = \mathbf{v}^T\mathbf{u}$.]

## Hint

Write the inner product as a matrix product and use $(A^T\mathbf{u})^T = \mathbf{u}^TA$.

## Solution

Since $\langle \mathbf{u}, \mathbf{v}\rangle = \mathbf{v}^T\mathbf{u}$,
$$\langle \mathbf{u}, A\mathbf{v}\rangle = (A\mathbf{v})^T\mathbf{u} = \mathbf{v}^TA^T\mathbf{u} = \langle A^T\mathbf{u}, \mathbf{v}\rangle.$$
