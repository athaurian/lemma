---
id: "alin-worksheet-npc-asistensi-9-aljabar-linear-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 9 Aljabar Linear (27 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-9-aljabar-linear"
question_number: 3
question_label: "Latihan Soal 3"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "TRUE"
    text: "True"
  - key: "FALSE"
    text: "False"
correct_choice: "TRUE"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 9 Aljabar Linear.pdf (p. 8)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck's solution slide (p. 9) prints the answer True."
---

## Problem

Diberikan matriks $A$ persegi yang dapat didiagonalkan, maka ada basis $\mathbb{R}^n$ yang terdiri dari vektor vektor eigen dari $A$.

## Hint

Unpack the definition of diagonalizability: $P^{-1}AP=D$ for an invertible $P$. Look at the columns of $P$.

## Solution

**True.** Let $A$ be $n\times n$ and diagonalizable. Then $P^{-1}AP=D$ for an invertible $P$ and a diagonal $D$, equivalently $AP=PD$.

Write $P=\begin{bmatrix} p_1 & p_2 & \cdots & p_n \end{bmatrix}$ and $D=\operatorname{diag}(d_1,\dots,d_n)$. Comparing columns in $AP=PD$ gives

$$A p_j = d_j p_j \qquad \text{for each } j.$$

So every column $p_j$ is an eigenvector of $A$. Since $P$ is invertible, its columns are linearly independent, and $n$ independent vectors in $\mathbb{R}^n$ form a basis. Hence $\{p_1,\dots,p_n\}$ is a basis of $\mathbb{R}^n$ made of eigenvectors of $A$.