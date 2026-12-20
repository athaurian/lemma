---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 2
question_label: "02"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 5-6)"
rubric_files: []
has_diagram: false
---

## Problem

A adalah matriks persegi dan 0 adalah nilai eigen dari A, maka $E_0 = \operatorname{Null}(A)$ (Benar atau Salah)

## Hint

Write the definition of the eigenspace $E_k$ for a general eigenvalue $k$, then set $k = 0$.

## Solution

Benar (true). For an eigenvalue $k$, the eigenspace is defined as
$$E_k = \operatorname{Null}(A - kI).$$
With $k = 0$ this reads $E_0 = \operatorname{Null}(A - 0I) = \operatorname{Null}(A)$.

The assumption that $0$ is an eigenvalue only guarantees that $E_0$ contains a nonzero vector. The identity $E_0 = \operatorname{Null}(A)$ is valid for every square matrix $A$.