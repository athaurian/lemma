---
id: "alin-notes-materi-ajar-5-2a-deplin-q12"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 12
question_label: "3 vektor di R2"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 29)"
rubric_files: []
has_diagram: false
---

## Problem

3 vektor di $R^2$

Berikan contoh himpunan terdiri atas 3 vektor di $R^2$
a. yang bebas linear
b. yang bergantung linear

## Hint

Compare the number of vectors with the dimension of the space.

## Solution

a. No such example exists. In $\mathbb{R}^2$ every set of 3 vectors is linearly dependent. If $v_1 = (a_1, b_1)$, $v_2 = (a_2, b_2)$, $v_3 = (a_3, b_3)$, the equation $k_1v_1 + k_2v_2 + k_3v_3 = 0$ is a homogeneous system of 2 equations in 3 unknowns. There is always at least one free variable, so there is a nontrivial solution. Equivalently, at most 2 vectors can be independent in a 2-dimensional space. The smiley on the slide marks this trap.

b. For example,
$$S = \{(1, 0), (0, 1), (1, 1)\}.$$
It is dependent because $(1,1) = (1,0) + (0,1)$, that is $1(1,0) + 1(0,1) - 1(1,1) = (0,0)$ is a nontrivial combination.
