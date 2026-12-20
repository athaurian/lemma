---
id: "alin-uas-jawab-pg-uas-1-q36"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 36
question_label: "36"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Sudut antara $2\\mathbf{a}$ dan $2\\mathbf{b}$ sama dengan sudut antara $T(\\mathbf{a})$ dan $T(\\mathbf{b})$"
  - key: "b"
    text: "$\\mathbf{a}$ dan $T(\\mathbf{a})$ mempunyai panjang yang sama"
  - key: "c"
    text: "$(\\operatorname{Det}([T]))^2 = 1$"
  - key: "d"
    text: "Semua jawaban lain BENAR"
correct_choice: "d"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 12)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 12)"
has_diagram: false
audit_notes:
  - "No key marking. The answer was derived and it agrees with the saved answer."
---

## Problem

$T : R^3 \to R^3$ merupakan isometri, maka...

a. Sudut antara $2\mathbf{a}$ dan $2\mathbf{b}$ sama dengan sudut antara $T(\mathbf{a})$ dan $T(\mathbf{b})$

b. $\mathbf{a}$ dan $T(\mathbf{a})$ mempunyai panjang yang sama

c. $(\operatorname{Det}([T]))^2 = 1$

d. Semua jawaban lain BENAR

## Hint

An isometry preserves lengths and angles, so its standard matrix is orthogonal.

## Solution

The answer is **d**. An isometry $T$ preserves lengths, so $|\mathbf{a}| = |T(\mathbf{a})|$ (b). It also preserves angles, and scaling both vectors by $2$ does not change the angle between them, so a holds. Its matrix $[T]$ is orthogonal, hence $\det([T]) = \pm 1$ and $(\det([T]))^2 = 1$ (c).

## Rubric Notes

Source markings: no highlight, the saved answer is d.
