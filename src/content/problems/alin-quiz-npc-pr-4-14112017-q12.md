---
id: "alin-quiz-npc-pr-4-14112017-q12"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 12
question_label: "B.4"
points: 3
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
correct_choice: "13"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-4-14112017-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

4. [3 poin] Hasil kali dalam antara $A = \begin{bmatrix} 2 & 1 & -2 \\ 1 & 4 & 3 \\ -6 & 2 & 1 \end{bmatrix}$ dan $B = \begin{bmatrix} -2 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ di mana $\langle A, B \rangle = trace(A^{T}B)$ adalah ….

## Hint

Compute the diagonal entries of $A^{T}B$ only, since the trace is their sum.

## Solution

First compute $A^{T}B$:

$$A^{T}B = \begin{bmatrix} 2 & 1 & -6 \\ 1 & 4 & 2 \\ -2 & 3 & 1 \end{bmatrix} \begin{bmatrix} -2 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} -4 & 4 & -6 \\ -2 & 16 & 2 \\ 4 & 12 & 1 \end{bmatrix}.$$

The trace is the sum of the diagonal entries:

$$trace(A^{T}B) = -4 + 16 + 1 = 13.$$

Equivalently, $\langle A, B \rangle = \sum_{i,j} a_{ij} b_{ij} = 2(-2) + 4 \cdot 4 + 1 \cdot 1 = 13$, since $B$ is diagonal.
