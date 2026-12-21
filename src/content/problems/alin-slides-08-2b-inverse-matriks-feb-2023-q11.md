---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 11
question_label: "Post-test"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slide 49)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Post-test.

1. Bagaimana memeriksa apakah dua matriks saling inverse?
2. Bagaimana menentukan inverse matriks dengan menggunakan obe?
3. Apakah semua spl dapat diselesaikan dengan mencari inverse matriks koefisien?
4. Jika $Ax = b$ mempunyai solusi tunggal dan $A$ persegi, apakah $A$ pasti mempunyai inverse?
5. Diberikan $Ax = b$, $A$ persegi dan tidak memiliki inverse, bagaimanakah solusi SPL tersebut?

## Hint

For questions 1 and 2, go back to the defining equation $AB = BA = I$ and to the row-reduction procedure on $[A \mid I]$. For questions 3 to 5, separate the cases where the coefficient matrix is invertible from the cases where it is singular.

## Solution

1. Check both products. Two square matrices $A$ and $B$ are mutual inverses exactly when $AB = I$ and $BA = I$. For square matrices one of the two equalities already implies the other, but checking both is the safe test.

2. Form $[A \mid I]$ and apply elementary row operations to the whole matrix until the left block becomes $I$. Then the right block is $A^{-1}$, that is $[I \mid A^{-1}]$. If the left block cannot be reduced to $I$ (a zero row appears), then $A$ has no inverse.

3. No. The inverse method requires the coefficient matrix $A$ to be square and invertible. If $A$ is singular or not square, use row reduction instead.

4. Yes. Suppose $A$ is square and $Ax = b$ has exactly one solution $x_0$. If $A$ had no inverse, then $Ax = 0$ would have a nontrivial solution $z \neq 0$, and $x_0 + z$ would be a second solution of $Ax = b$, a contradiction. Hence $A$ is invertible.

5. If $A$ is square but not invertible, the system is either inconsistent (no solution) or has infinitely many solutions. Row reducing the augmented matrix decides which: a row $[0 \cdots 0 \mid c]$ with $c \neq 0$ means no solution, otherwise the free variables produce infinitely many solutions.
