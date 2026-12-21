---
id: "alin-notes-materi-ajar-2-2-inverse-matriks-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.2 Inverse Matriks"
paper_slug: "alin-notes-materi-ajar-2-2-inverse-matriks"
question_number: 14
question_label: "Latihan 6"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_2 Inverse Matriks.pdf (p. 41)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 6

A. Jawablah BENAR atau SALAH

1. Perkalian matriks bersifat komutatif.
2. Menerapkan operasi baris elementer pada $A$ hasilnya sama dengan $EA$, dengan $E$ matriks elementer yang sesuai dan diperoleh dari $I$.
3. Setiap matriks elementer mempunyai inverse dan inversenya juga elementer.

B. Pada prosedur apa saja operasi baris elementer digunakan?

1. Menyelesaikan sistem persamaan linier
2. Mencari inverse matriks (jika ada)

## Hint

For the true/false items, look for a small counterexample or recall the correspondence between row operations and elementary matrices.

## Solution

A.

**1. Salah.** For example, with $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$,

$$AB = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} \neq \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} = BA.$$

**2. Benar.** Applying an elementary row operation to $A$ gives the same result as left-multiplying $A$ by the elementary matrix $E$ obtained by applying that same operation to $I$.

**3. Benar.** The inverse of an elementary matrix is the elementary matrix of the inverse row operation: swap the same two rows back, multiply by $\frac{1}{k}$, or subtract the same multiple.

B. 1 and 2, as the source lists them. Elementary row operations also produce echelon forms and reduced row echelon forms, which underlie both procedures, and they are used to compute determinants and ranks.
