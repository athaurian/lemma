---
id: "alin-notes-materi-ajar-2-2-inverse-matriks-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.2 Inverse Matriks"
paper_slug: "alin-notes-materi-ajar-2-2-inverse-matriks"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_2 Inverse Matriks.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Pre-test

Jawablah pertanyaan berikut ini:

1. Tiga jenis operasi baris elementer adalah......
2. $A$ dan $B$ saling inverse, maka

   $AB = BA = ....$

3. (B/S) matriks nol (persegi) mempunyai inverse
4. (B/S) $A$ dan $B$ mempunyai inverse, maka $A+B$ mempunyai inverse.

Diskusikan jawaban Anda dengan teman belajar.

## Hint

Recall the definition $AB = BA = I$ and the three elementary row operations. For the true/false items, try the smallest examples you can build.

## Solution

1. The three elementary row operations are: (i) multiply one row by a nonzero constant, (ii) interchange two rows, (iii) add a scalar multiple of one row to another row.

2. $AB = BA = I$, the identity matrix.

3. Salah (false). The square zero matrix $O$ has no inverse: for every matrix $B$, $OB = O \neq I$ (for $n \ge 1$). In particular $O$ is already in reduced row echelon form with a zero row.

4. Salah (false). Take $A = I_2$ and $B = -I_2$, both invertible. Then $A + B = O$, which has no inverse. The sum of invertible matrices is not necessarily invertible (the set of invertible matrices is not closed under addition).
