---
id: "alin-worksheet-npc-asistensi-9-aljabar-linear-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 9 Aljabar Linear (27 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-9-aljabar-linear"
question_number: 6
question_label: "Latihan Soal 6"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "TRUE"
    text: "True"
  - key: "FALSE"
    text: "False"
correct_choice: "TRUE"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 9 Aljabar Linear.pdf (p. 14)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck's solution slide (p. 15) prints the answer True."
---

## Problem

Diketahui matriks $A$ mempunyai persamaan karakteristik $\lambda^2(\lambda+2)^3(\lambda-1)^4=0$. Jika multiplisitas geometri untuk nilai eigen $-2$ adalah $2$, maka $A$ tidak dapat didiagonalkan.

## Hint

Read the algebraic multiplicity of $-2$ off the exponent of $(\lambda+2)$ and compare it with the given geometric multiplicity.

## Solution

**True.** The characteristic polynomial is

$$\lambda^2(\lambda+2)^3(\lambda-1)^4,$$

so the eigenvalues and their algebraic multiplicities are:

- $\lambda=0$ with $m_a(0)=2$
- $\lambda=-2$ with $m_a(-2)=3$
- $\lambda=1$ with $m_a(1)=4$

The matrix is $9\times 9$ because the multiplicities add up to $2+3+4=9$.

For the eigenvalue $-2$ the geometric multiplicity is given as $m_g(-2)=2$, while $m_a(-2)=3$. A matrix is diagonalizable if and only if $m_g(\lambda)=m_a(\lambda)$ for every eigenvalue, so here $A$ is not diagonalizable.