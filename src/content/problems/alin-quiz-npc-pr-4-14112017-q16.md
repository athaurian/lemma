---
id: "alin-quiz-npc-pr-4-14112017-q16"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 16
question_label: "C.4"
points: 5
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-4-14112017-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

4. [5 poin] $B = \left\{ \left( \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}} \right), \left( \frac{1}{\sqrt{2}}, 0, -\frac{1}{\sqrt{2}} \right), \left( \frac{1}{\sqrt{6}}, -\sqrt{\frac{2}{3}}, \frac{1}{\sqrt{6}} \right) \right\}$ adalah basis ortonormal dari $\mathbb{R}^{3}$. Tentukan matriks koordinat $x = (3, 1, -1)$ relatif terhadap basis $B$.

## Hint

For an orthonormal basis, each coordinate is just a dot product with the corresponding basis vector.

## Solution

Let $b_{1}, b_{2}, b_{3}$ be the three vectors of $B$. Since $B$ is orthonormal, the coordinate vector is $[x]_{B} = \begin{bmatrix} c_{1} \\ c_{2} \\ c_{3} \end{bmatrix}$ with

$$c_{i} = \langle x, b_{i} \rangle = x \cdot b_{i}.$$

Compute each one for $x = (3, 1, -1)$:

$$c_{1} = \frac{3 + 1 - 1}{\sqrt{3}} = \frac{3}{\sqrt{3}} = \sqrt{3},$$

$$c_{2} = \frac{3}{\sqrt{2}} + 0 - \frac{-1}{\sqrt{2}} = \frac{4}{\sqrt{2}} = 2\sqrt{2},$$

$$c_{3} = \frac{3}{\sqrt{6}} - \sqrt{\frac{2}{3}} - \frac{1}{\sqrt{6}} = \frac{2}{\sqrt{6}} - \sqrt{\frac{2}{3}} = 0.$$

Therefore

$$[x]_{B} = \begin{bmatrix} \sqrt{3} \\ 2\sqrt{2} \\ 0 \end{bmatrix}.$$

Check: $\sqrt{3}b_{1} + 2\sqrt{2}b_{2} = (1,1,1) + (2,0,-2) = (3,1,-1) = x$.
