---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

16. Prove: If $A$ has linearly independent column vectors, and if $\mathbf{b}$ is orthogonal to the column space of $A$, then the least squares solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x} = \mathbf{0}$.

## Hint

The normal equations are $A^TA\mathbf{x} = A^T\mathbf{b}$. Orthogonality makes $A^T\mathbf{b} = \mathbf{0}$, and independent columns make $A^TA$ invertible.

## Solution

Since $\mathbf{b}$ is orthogonal to every column of $A$, we have $A^T\mathbf{b} = \mathbf{0}$. The least squares solutions satisfy the normal equations
$$A^TA\mathbf{x} = A^T\mathbf{b} = \mathbf{0}.$$
The linear independence of the columns of $A$ makes $A^TA$ invertible by Theorem 6.4.3, so $\mathbf{x} = (A^TA)^{-1}\mathbf{0} = \mathbf{0}$ is the unique least squares solution.
