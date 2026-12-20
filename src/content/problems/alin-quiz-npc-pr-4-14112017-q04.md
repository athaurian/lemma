---
id: "alin-quiz-npc-pr-4-14112017-q04"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 4
question_label: "A.4"
points: 3
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-4-14112017-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

4. [3 poin] Bila $u = (u_{1}, u_{2}, u_{3})$ dan $v = (v_{1}, v_{2}, v_{3})$ adalah vektor anggota $\mathbb{R}^{3}$, maka $f(u, v) = 2u_{1}v_{1} + 3u_{2}v_{2} - 2u_{2}v_{2}$ merupakan salah satu hasil kali dalam di $\mathbb{R}^{3}$.

## Hint

Combine the like terms first, then test the positive-definiteness axiom on a standard basis vector.

## Solution

**Salah** (false). Combine the like terms:

$$f(u, v) = 2u_{1}v_{1} + 3u_{2}v_{2} - 2u_{2}v_{2} = 2u_{1}v_{1} + u_{2}v_{2}.$$

This function is symmetric and bilinear, so it satisfies the first axioms of an inner product. It fails positive definiteness, however. For $e_{3} = (0, 0, 1)$,

$$f(e_{3}, e_{3}) = 2 \cdot 0 \cdot 0 + 0 \cdot 0 = 0,$$

even though $e_{3} \neq (0, 0, 0)$. An inner product needs $f(u, u) > 0$ for every $u \neq 0$, so $f$ is not an inner product on $\mathbb{R}^{3}$. Equivalently, its matrix $\begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}$ is singular.
