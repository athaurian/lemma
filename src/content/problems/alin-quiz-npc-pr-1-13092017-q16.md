---
id: "alin-quiz-npc-pr-1-13092017-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 16
question_label: "C.1"
points: 7
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
correct_choice: "a = -3, b = 3, c = -1, d = 1"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-1-13092017-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

1. [7] Tentukan nilai a, b, c, dan d agar memenuhi persamaan matriks berikut ini.

$$\begin{bmatrix} 3 & a \\ 1 & a+b \end{bmatrix} = \begin{bmatrix} b & c-2d \\ c+2d & 0 \end{bmatrix}$$

## Hint

Two matrices are equal exactly when every corresponding entry is equal. That gives four equations in the four unknowns.

## Solution

Equating corresponding entries:

$$\begin{aligned} 3 &= b \\ a &= c - 2d \\ 1 &= c + 2d \\ a + b &= 0 \end{aligned}$$

From $b = 3$ and $a + b = 0$ we get $a = -3$. Then $c - 2d = -3$ and $c + 2d = 1$. Adding them gives $2c = -2$, hence $c = -1$. Then $2d = 1 - c = 2$, which gives $d = 1$.

Hence $a = -3$, $b = 3$, $c = -1$, $d = 1$. Check: $\begin{bmatrix} 3 & -3 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 3 & -1-2 \\ -1+2 & 0 \end{bmatrix}$.