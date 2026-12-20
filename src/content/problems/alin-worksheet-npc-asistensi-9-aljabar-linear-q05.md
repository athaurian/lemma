---
id: "alin-worksheet-npc-asistensi-9-aljabar-linear-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 9 Aljabar Linear (27 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-9-aljabar-linear"
question_number: 5
question_label: "Latihan Soal 5"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 9 Aljabar Linear.pdf (p. 12)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck's solution slide (p. 13) prints the answer True."
  - "As usual in this course, the statement is read for a matrix whose characteristic polynomial splits over the field, that is, all eigenvalues are real."
---

## Problem

Setiap nilai eigen dari $A$ mempunyai multiplisitas geometri sama dengan multiplisitas aljabarnya, maka $A$ dapat didiagonalkan.

## Hint

Count linearly independent eigenvectors. The algebraic multiplicities add up to $n$, and eigenspaces belonging to different eigenvalues are independent.

## Solution

**True.** Let $A$ be $n\times n$. The algebraic multiplicities of its eigenvalues add up to $n$, the degree of the characteristic polynomial (counted with multiplicity, over the field where it splits). The geometric multiplicity of an eigenvalue $\lambda$ is $m_g(\lambda)=\dim E_\lambda$.

Assume $m_g(\lambda)=m_a(\lambda)$ for every eigenvalue $\lambda$. Choosing a basis for each eigenspace gives

$$\sum_{\lambda} m_g(\lambda)=\sum_{\lambda} m_a(\lambda)=n$$

linearly independent eigenvectors, because eigenvectors for distinct eigenvalues are linearly independent. These $n$ vectors form a basis of $\mathbb{R}^n$, so $A$ is diagonalizable.

The same argument over $\mathbb{C}$ covers matrices with non-real eigenvalues, but diagonalizability over $\mathbb{R}$ additionally requires all eigenvalues to be real.