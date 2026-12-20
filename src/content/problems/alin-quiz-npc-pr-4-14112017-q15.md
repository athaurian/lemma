---
id: "alin-quiz-npc-pr-4-14112017-q15"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 15
question_label: "C.3"
points: 10
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-4-14112017-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

3. [10 poin] Carilah $W^{\perp}$ apabila diketahui :

a. $W$ adalah subruang di mana semua vektor-vektornya terletak pada garis $y = -x/3$

b. $W$ adalah subruang yang direntang oleh himpunan $\{(0, 2, 1), (4, 0, -3), (6, 1, -4)\}$.

## Hint

A vector is in $W^{\perp}$ exactly when it is orthogonal to every vector of $W$, so it is enough to be orthogonal to a spanning set of $W$.

## Solution

**a.** The line $y = -x/3$ consists of the vectors $(x, -x/3) = \frac{x}{3}(3, -1)$, so $W = \operatorname{span}\{(3, -1)\}$ in $\mathbb{R}^{2}$. A vector $v = (a, b)$ is in $W^{\perp}$ exactly when

$$(a, b) \cdot (3, -1) = 3a - b = 0,$$

that is, $b = 3a$. Therefore

$$W^{\perp} = \{(a, 3a) : a \in \mathbb{R}\} = \operatorname{span}\{(1, 3)\},$$

the line $y = 3x$, with dimension $1$.

**b.** The third generator is a combination of the first two:

$$(6, 1, -4) = \tfrac{1}{2}(0, 2, 1) + \tfrac{3}{2}(4, 0, -3),$$

so $W = \operatorname{span}\{(0,2,1), (4,0,-3)\}$ has dimension $2$. A vector $(x,y,z)$ lies in $W^{\perp}$ when it is orthogonal to both generators:

$$2y + z = 0, \qquad 4x - 3z = 0.$$

From the first equation $z = -2y$, and from the second $x = \frac{3z}{4} = -\frac{3y}{2}$. Taking $y = 2$ gives $(-3, 2, -4)$, so

$$W^{\perp} = \operatorname{span}\{(-3, 2, -4)\} = \operatorname{span}\{(3, -2, 4)\},$$

with dimension $1$. Check: $(3,-2,4) \cdot (0,2,1) = -4 + 4 = 0$ and $(3,-2,4) \cdot (4,0,-3) = 12 - 12 = 0$, and $\dim W + \dim W^{\perp} = 2 + 1 = 3$.
