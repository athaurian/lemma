---
id: "alin-worksheet-npc-asistensi-prauas-q12"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 12
question_label: "Slide 22"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
---

## Problem

Jika $A = PDP^{-1}$, dengan $D$ matriks diagonal, maka $D$ juga merupakan hasil diagonalisasi dari $A^k$ dengan $k$ bilangan bulat positif

## Hint

Compute $A^k$ by repeatedly substituting $A = PDP^{-1}$ and canceling $P^{-1}P$.

## Solution

**Answer: False.** For any positive integer $k$,

$$A^k = (PDP^{-1})^k = (PDP^{-1})(PDP^{-1})\cdots(PDP^{-1}) = PD^kP^{-1},$$

because the intermediate factors $P^{-1}P$ cancel to $I$. The matrix that diagonalizes $A^k$ is $D^k$, not $D$. Unless $D^k = D$ (for example when every diagonal entry is $0$ or $1$), $D$ is not the diagonal form of $A^k$, so the claim is false in general.

## Rubric Notes

Official answer printed on p. 22: False.
