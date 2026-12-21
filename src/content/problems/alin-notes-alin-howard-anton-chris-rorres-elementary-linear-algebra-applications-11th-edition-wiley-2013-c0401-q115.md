---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 25
question_label: "25"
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

25. Prove that if $A$ is any $m \times n$ matrix, then $A^TA$ has an orthonormal set of $n$ eigenvectors.

## Hint

$A^TA$ is an $n \times n$ symmetric matrix. Apply Theorem 7.2.1 to it.

## Solution

The matrix $A^TA$ is $n \times n$, and it is symmetric:
$$(A^TA)^T = A^T(A^T)^T = A^TA.$$
By Theorem 7.2.1 every symmetric matrix is orthogonally diagonalizable, so there is an orthonormal basis of $R^n$ consisting of eigenvectors of $A^TA$. Hence $A^TA$ has an orthonormal set of $n$ eigenvectors.
