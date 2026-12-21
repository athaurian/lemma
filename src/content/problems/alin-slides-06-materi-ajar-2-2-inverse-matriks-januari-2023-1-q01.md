---
id: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Inverse Matriks (Materi Ajar 2_2, Jan 2023)"
paper_slug: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1"
question_number: 1
question_label: "Pre-test"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/06_Materi Ajar 2-2_Inverse Matriks Januari 2023 (1).pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Pre-test

Jawablah pertanyaan berikut ini:

1. Tiga jenis operasi baris elementer adalah......
2. $A$ dan $B$ saling inverse, maka

   $AB = BA = ....$

3. (B/S) matriks nol (persegi) mempunyai inverse
4. (B/S) $A$ dan $B$ mempunyai inverse, maka $A+B$ mempunyai inverse.

## Hint

Recall the definition $AB = BA = I$ and the three elementary row operations. For the true/false items, test the smallest matrices you can build.

## Solution

1. The three elementary row operations are: multiply one row by a nonzero constant, interchange two rows, and add a scalar multiple of one row to another row.

2. $AB = BA = I$, the identity matrix.

3. Salah (false). The square zero matrix $O$ has no inverse, because $OB = O \neq I$ for every matrix $B$ of the same order. Equivalently, $O$ is already in reduced row echelon form with a zero row, so it cannot be reduced to $I$.

4. Salah (false). Take $A = I_2$ and $B = -I_2$, both invertible. Their sum $A + B = O$ has no inverse. So invertibility is not preserved by addition.
