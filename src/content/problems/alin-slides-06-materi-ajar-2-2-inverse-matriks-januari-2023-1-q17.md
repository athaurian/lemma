---
id: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Inverse Matriks (Materi Ajar 2_2, Jan 2023)"
paper_slug: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1"
question_number: 17
question_label: "Post-test"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/06_Materi Ajar 2-2_Inverse Matriks Januari 2023 (1).pdf (p. 47)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Post-test

1. Bagaimana memeriksa apakah dua matriks saling inverse?
2. Bagaimana menentukan inverse matriks dengan menggunakan obe?
3. Apakah semua spl dapat diselesaikan dengan mencari inverse matriks koefisien?
4. Jika $Ax = b$ mempunyai solusi tunggal dan $A$ persegi, apakah $A$ pasti mempunyai inverse?

## Hint

Go back to the definition $AB = BA = I$ and to the augmented-matrix procedure $(A \mid I) \to (I \mid A^{-1})$.

## Solution

1. Multiply them in both orders and check whether both products are the identity: $AB = I$ and $BA = I$. For two square matrices of the same order it is enough to check one product, because $AB = I$ already implies $BA = I$.

2. Form the augmented matrix $(A \mid I)$ and apply elementary row operations until the left block becomes $I$. If that succeeds, the right block is $A^{-1}$. If a zero row appears on the left, $A$ has no inverse.

3. No. The method needs the coefficient matrix to be square and invertible. A singular coefficient matrix can give an inconsistent system or one with infinitely many solutions, and a rectangular system has no inverse coefficient matrix at all. Row reduction on the augmented matrix handles all of these cases.

4. Yes. If $A$ is square and $Ax = b$ has a unique solution, then the reduced row echelon form of $A$ has no free variable and no zero row, so it is $I$. That means $A$ is a product of elementary matrices and is therefore invertible. Equivalently, if $A$ were singular, the system would have no solution or infinitely many.
