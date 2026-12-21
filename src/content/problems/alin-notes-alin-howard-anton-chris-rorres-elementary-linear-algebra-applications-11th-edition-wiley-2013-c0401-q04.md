---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex64"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 401 / book p. 387)"
rubric_files: []
has_diagram: false
---

## Problem

29. Let $A$ be an $m \times n$ matrix with linearly independent row vectors. Find a standard matrix for the orthogonal projection of $R^n$ onto the row space of $A$.

## Hint

The row space of $A$ is the column space of $A^T$. Apply the projection formula for a matrix with linearly independent columns.

## Solution

The row space of $A$ is the column space of $A^T$. Since the rows of $A$ are linearly independent, the columns of $A^T$ are linearly independent, so by Theorem 6.4.3 the matrix $(A^T)^T A^T = AA^T$ is invertible. The orthogonal projection of $R^n$ onto $\operatorname{col}(A^T)$ therefore has standard matrix
$$P = A^T(AA^T)^{-1}A.$$
Indeed $P$ is symmetric, $P^2 = A^T(AA^T)^{-1}(AA^T)(AA^T)^{-1}A = P$, its column space is $\operatorname{col}(A^T)$, and $Px - x = A^T(AA^T)^{-1}Ax - x$ is orthogonal to every column of $A^T$:
$$(A^T)^T\bigl(A^T(AA^T)^{-1}Ax - x\bigr) = A(A^TA)(AA^T)^{-1}x - Ax = 0.$$
