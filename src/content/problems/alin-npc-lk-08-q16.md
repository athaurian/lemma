---
id: "alin-npc-lk-08-q16"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 16
question_label: "16"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 15)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 14-15)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

Operator linear $T$ di $\mathbb{R}^n$ mempunyai invers, maka $\operatorname{rank}(T) = n$.

## Hint

An invertible operator has an invertible standard matrix. What is the rank of an invertible $n \times n$ matrix?

## Solution

Benar (True). If $T$ is invertible, its standard matrix $[T]$ is an invertible $n \times n$ matrix. An invertible square matrix has full rank, so $\operatorname{rank}([T]) = n$. Since $\operatorname{rank}(T) = \dim(\operatorname{range}(T)) = \operatorname{rank}([T])$, we get $\operatorname{rank}(T) = n$.

## Rubric Notes

Official answer key (Pembahasan LK 8, p. 15), verbatim:

> Benar
>
> Operator linear yang invertibel pasti memiliki matriks transformasi yang invertibel juga sehingga berdasarkan kalimat ekuivalen pada matriks persegi, matriksnya juga pasti memiliki $\operatorname{rank}([T]) = n$. Karena $\operatorname{rank}([T]) = n$, $\operatorname{rank}(T)$ juga pasti $n$.
