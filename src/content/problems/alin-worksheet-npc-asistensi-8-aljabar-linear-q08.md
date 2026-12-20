---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 8
question_label: "Latihan Soal 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 26)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
---

## Problem

True or False, If the RREF of a square matrix A contains row of zeros, then A does not have any eigenvalue

## Hint

Look for a matrix whose RREF has a zero row but which still has an eigenvalue. What is the simplest such matrix?

## Solution

**False.** A counterexample is the zero matrix $A = 0$ of size $n \times n$. Its RREF is the zero matrix itself, which contains rows of zeros, yet for every $x \neq 0$,

$$Ax = 0 = 0 \cdot x,$$

so $\lambda = 0$ is an eigenvalue of $A$.

A nonzero example is

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix},$$

whose RREF already is $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ with a zero row. Its eigenvalues are $1$ and $0$, since $\det(\lambda I - A) = \lambda(\lambda - 1)$.

A zero row in the RREF only says that $A$ is singular, which means $0$ is an eigenvalue. It says nothing about the other eigenvalues and certainly does not rule out all of them.