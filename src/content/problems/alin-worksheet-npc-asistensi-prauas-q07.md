---
id: "alin-worksheet-npc-asistensi-prauas-q07"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 7
question_label: "Slide 14"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Dimensi Ruang Eigen $E_2$ adalah 2'
  - key: "b"
    text: 'Multiplisitas geometri untuk nilai Eigen 1 adalah 1'
  - key: "c"
    text: 'E2 adalah subruang di $\mathbb{R}^6$'
  - key: "d"
    text: 'Multiplisitas aljabar untuk nilai Eigen -5 adalah 3'
correct_choice: "a"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (pp. 14-15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
  - "Option c prints 'E2' without a subscript, transcribed as printed."
---

## Problem

$A$ adalah matriks dengan persamaan karakteristik $(\lambda - 1)(\lambda - 2)^2(\lambda + 5)^3=0$, maka pernyataan berikut ini bernilai benar, kecuali...

a. Dimensi Ruang Eigen $E_2$ adalah 2

b. Multiplisitas geometri untuk nilai Eigen 1 adalah 1

c. E2 adalah subruang di $\mathbb{R}^6$

d. Multiplisitas aljabar untuk nilai Eigen -5 adalah 3

## Hint

The exponents in the characteristic polynomial give algebraic multiplicities, and for each eigenvalue $1 \le m_g(\lambda) \le m_a(\lambda)$. Which option asserts an exact geometric multiplicity that is not forced?

## Solution

**Answer: a.** The characteristic polynomial has degree $6$, so $A$ is $6 \times 6$, with algebraic multiplicities $m_a(1) = 1$, $m_a(2) = 2$ and $m_a(-5) = 3$.

- a: not forced. $1 \le m_g(2) \le m_a(2) = 2$, so $m_g(2)$ may be $1$ (for example for a Jordan block of size $2$) or $2$ (for a diagonal block). The dimension of $E_2$ need not be $2$.
- b: true. $m_a(1) = 1$ forces $1 \le m_g(1) \le 1$, which leaves $m_g(1) = 1$.
- c: true. Since $A$ is $6 \times 6$, every vector in $E_2 = \text{Null}(A - 2I)$ lies in $\mathbb{R}^6$, and $E_2$ is a subspace.
- d: true, the exponent of $(\lambda + 5)$ is $3$.

## Rubric Notes

Official answer printed on p. 15: Dimensi Ruang Eigen $E_2$ adalah 2.
