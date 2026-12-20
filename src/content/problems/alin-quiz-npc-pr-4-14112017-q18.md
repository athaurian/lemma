---
id: "alin-quiz-npc-pr-4-14112017-q18"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 18
question_label: "C.6"
points: 9
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-4-14112017-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

6. [9 poin] Diketahui hasil kali dalam di $P_{2}$ antara vektor $\vec{p} = p(x) = 2x^{2} + 5x - 1$ dan $\vec{q} = q(x) = x^{2} + 2x$ adalah $\langle \vec{p}, \vec{q} \rangle = \int_{0}^{1} p(x)q(x)\,dx$. Tentukan :

a. Norm $\vec{p}$

b. Norm $\vec{q}$

c. Jarak antara $\vec{p}$ dan $\vec{q}$

## Hint

The norm is $\lVert p \rVert = \sqrt{\langle p, p \rangle}$ and the distance is $\lVert p - q \rVert = \sqrt{\langle p - q, p - q \rangle}$, so expand each product and integrate term by term on $[0,1]$.

## Solution

**a.** Expand $p(x)^{2}$:

$$p(x)^{2} = (2x^{2} + 5x - 1)^{2} = 4x^{4} + 20x^{3} + 21x^{2} - 10x + 1,$$

so

$$\langle p, p \rangle = \int_{0}^{1} p(x)^{2}\,dx = \frac{4}{5} + 5 + 7 - 5 + 1 = \frac{44}{5},$$

and $\lVert p \rVert = \sqrt{\frac{44}{5}} = \frac{2\sqrt{55}}{5}$.

**b.** Expand $q(x)^{2}$:

$$q(x)^{2} = (x^{2} + 2x)^{2} = x^{4} + 4x^{3} + 4x^{2},$$

so

$$\langle q, q \rangle = \int_{0}^{1} q(x)^{2}\,dx = \frac{1}{5} + 1 + \frac{4}{3} = \frac{38}{15},$$

and $\lVert q \rVert = \sqrt{\frac{38}{15}}$.

**c.** The distance is $\lVert p - q \rVert$. Since

$$p(x) - q(x) = (2x^{2} + 5x - 1) - (x^{2} + 2x) = x^{2} + 3x - 1,$$

we get

$$(x^{2} + 3x - 1)^{2} = x^{4} + 6x^{3} + 7x^{2} - 6x + 1$$

and

$$\langle p - q, p - q \rangle = \frac{1}{5} + \frac{3}{2} + \frac{7}{3} - 3 + 1 = \frac{61}{30}.$$

Therefore the distance is

$$\lVert p - q \rVert = \sqrt{\frac{61}{30}}.
