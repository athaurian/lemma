---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 9
question_label: "09"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
rubric_files: []
has_diagram: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 22)"
---

## Problem

$A$ adalah matriks $3 \times 3$ yang mempunyai dua nilai eigen yang berbeda, Jika setiap nilai eigen mempunyai dimensi ruang eigen satu, maka $A$ dapat didiagonalkan.

## Hint

A $3 \times 3$ matrix with only two distinct eigenvalues must repeat one of them. Compare its algebraic multiplicity with the geometric multiplicity you are given.

## Solution

**Salah** (false). Let the two distinct eigenvalues be $a$ and $b$. Since $A$ is $3 \times 3$, its characteristic polynomial is $(x - a)^2(x - b)$ up to a sign and the order of the factors, so the algebraic multiplicities are $m_a(a) = 2$ and $m_a(b) = 1$.

The hypothesis says each eigenspace has dimension one, that is $m_g(a) = m_g(b) = 1$. For the eigenvalue $a$,

$$m_g(a) = 1 \neq 2 = m_a(a),$$

so by Theorem 7.4 $A$ is not diagonalizable. Equivalently, the total geometric multiplicity is $1 + 1 = 2 < 3$.

A concrete example is

$$A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}.$$

Its eigenvalues are $1$ (algebraic multiplicity 2) and $2$ (algebraic multiplicity 1). The matrix $A - I$ has rank 2, so $m_g(1) = 1$, and $A$ is not diagonalizable.
