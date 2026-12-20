---
id: "alin-quiz-npc-pr-4-14112017-q06"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 6
question_label: "A.6"
points: 3
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

6. [3 poin] Setiap himpunan ortogonal bersifat bebas linier.

## Hint

Check whether an orthogonal set is allowed to contain the zero vector, then prove the usual statement for sets whose vectors are all nonzero.

## Solution

**Salah** (false). In $\mathbb{R}^{2}$ the set

$$S = \left\{ \begin{bmatrix} 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 0 \end{bmatrix} \right\}$$

is orthogonal, since the zero vector is orthogonal to every vector, but it is not linearly independent: $1 \cdot \begin{bmatrix} 0 \\ 0 \end{bmatrix} + 0 \cdot \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$ is a nontrivial combination.

What is true: every orthogonal set of **nonzero** vectors is linearly independent. Suppose $\sum_i c_i v_i = 0$ and $v_j \neq 0$. Taking the inner product with $v_j$,

$$0 = \left\langle \sum_i c_i v_i, v_j \right\rangle = c_j \langle v_j, v_j \rangle,$$

and $\langle v_j, v_j \rangle \neq 0$ because $v_j \neq 0$, so $c_j = 0$ for every $j$.
