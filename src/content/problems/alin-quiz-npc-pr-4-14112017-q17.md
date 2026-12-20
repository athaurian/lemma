---
id: "alin-quiz-npc-pr-4-14112017-q17"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 17
question_label: "C.5"
points: 13
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-4-14112017-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. [13 poin] Carilah persamaan parabola yang paling sesuai untuk menyajikan titik-titik (1, 6), (2, 1), (-1, 5), (-2, 2)

## Hint

Write the parabola as $y = a + bx + cx^{2}$, build the $4 \times 3$ design matrix from the four points, and solve the normal equations $A^{T}A\begin{bmatrix} a \\ b \\ c \end{bmatrix} = A^{T}y$.

## Solution

Model the parabola as $y = a + bx + cx^{2}$. The four points give the overdetermined system $A\begin{bmatrix} a \\ b \\ c \end{bmatrix} = y$ with

$$A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 4 \\ 1 & -1 & 1 \\ 1 & -2 & 4 \end{bmatrix}, \qquad y = \begin{bmatrix} 6 \\ 1 \\ 5 \\ 2 \end{bmatrix}.$$

The normal equations are

$$A^{T}A = \begin{bmatrix} 4 & 0 & 10 \\ 0 & 10 & 0 \\ 10 & 0 & 34 \end{bmatrix}, \qquad A^{T}y = \begin{bmatrix} 14 \\ -1 \\ 23 \end{bmatrix}.$$

The second equation gives $10b = -1$, so $b = -\frac{1}{10}$. The remaining system is

$$4a + 10c = 14, \qquad 10a + 34c = 23.$$

From the first equation $a = \frac{14 - 10c}{4}$. Substituting: $10 \cdot \frac{14 - 10c}{4} + 34c = 23$, so $35 - 25c + 34c = 23$, hence $9c = -12$ and $c = -\frac{4}{3}$. Then $a = \frac{14 + 40/3}{4} = \frac{41}{6}$.

Therefore the best-fit parabola is

$$y = \frac{41}{6} - \frac{1}{10}x - \frac{4}{3}x^{2}.$$
