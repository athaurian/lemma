---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 6
question_label: "Latihan Soal 6"
points: null
language: "mixed"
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
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-8-aljabar-linear-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 22)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
  - "The printed solution derives only lambda = 4 and misses lambda = 0, but the printed verdict False is correct."
---

## Problem

Diberikan $A = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}$ maka 2 adalah nilai eigen dari $A$.

True/False

## Hint

Compute the characteristic polynomial $\det(\lambda I - A)$ and find all of its roots. A single eigenvalue is not enough to decide.

## Solution

**False.** Compute the characteristic polynomial:

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 2 & -2 \\ -2 & \lambda - 2 \end{vmatrix} = (\lambda - 2)^2 - 4 = \lambda^2 - 4\lambda = \lambda(\lambda - 4).$$

The eigenvalues are $\lambda = 0$ and $\lambda = 4$. Since $2$ is neither of them, the statement is false. Equivalently,

$$A - 2I = \begin{bmatrix} 0 & 2 \\ 2 & 0 \end{bmatrix}$$

is invertible, so $(A - 2I)x = 0$ has only the trivial solution $x = 0$ and $2$ is not an eigenvalue.