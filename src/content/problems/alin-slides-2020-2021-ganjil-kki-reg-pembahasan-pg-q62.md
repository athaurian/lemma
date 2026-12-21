---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q62"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 2
question_label: "2"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: False is selected. Handwritten note: harusnya hasil diagonalisasi A^k itu D^k."
---

## Problem

Jika $A = PDP^{-1}$ dengan $D$ matriks diagonal, maka $D$ juga merupakan hasil diagonalisasi dari $A^{k}$ dengan $k$ bilangan bulat positif.

## Hint

Raise $A = PDP^{-1}$ to the power $k$ and watch the inner $P^{-1}P$ pairs.

## Solution

The statement is **False**. Since $A = PDP^{-1}$,

$$A^{k} = PD^{k}P^{-1},$$

so the matrix that diagonalizes $A^{k}$ (with the same $P$) is $D^{k}$, not $D$. For example with $D = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ and $k = 2$, $A^{2} = P\begin{pmatrix} 4 & 0 \\ 0 & 9 \end{pmatrix}P^{-1}$, and $D \neq D^{2}$.

## Rubric Notes

Source markings: False is selected, with the note 'harusnya hasil diagonalisasi A^k itu D^k' (the diagonalization of A^k should be D^k).
