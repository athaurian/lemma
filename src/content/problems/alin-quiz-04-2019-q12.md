---
id: "alin-quiz-04-2019-q12"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 12
question_label: "12"
points: 2.86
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
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Matriks $A$ dapat didiagonalkan, maka untuk setiap nilai eigen dari $A$ multiplisitas geometrinya sama dengan multiplisitas aljabarnya.

## Hint

Diagonalizability means the eigenspaces together are large enough to span $R^n$.

## Solution

The statement is **True**. Let $m_k$ be the algebraic multiplicity and $g_k = \dim E_k$ the geometric multiplicity of an eigenvalue $k$ of the $n \times n$ matrix $A$. Always $g_k \le m_k$, and $\sum m_k = n$. The matrix $A$ is diagonalizable exactly when the eigenspaces together span $R^n$, that is, when $\sum g_k = n$. Since $\sum g_k \le \sum m_k = n$, equality $\sum g_k = n$ forces $g_k = m_k$ for every $k$.