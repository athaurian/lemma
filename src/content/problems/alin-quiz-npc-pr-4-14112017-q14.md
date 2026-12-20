---
id: "alin-quiz-npc-pr-4-14112017-q14"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 14
question_label: "C.2"
points: 8
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed claim is false: h(p,q) = p1q2 + 3p2q3 + 4p3q1 is not symmetric (h(e1,e2) = 1, h(e2,e1) = 0) and h((1,-2,1),(1,-2,1)) = -4 < 0. The solution shows the counterexamples. Possibly the subscripts are a typo for a diagonal form such as p1q1 + 3p2q2 + 4p3q3."
---

## Problem

2. [8 poin] Untuk $p = (p_{1}, p_{2}, p_{3})$ dan $v = (q_{1}, q_{2}, q_{3})$ di $\mathbb{R}^{3}$, buktikan bahwa fungsi $h(p, q) = p_{1}q_{2} + 3p_{2}q_{3} + 4p_{3}q_{1}$ adalah salah satu hasil kali dalam di $\mathbb{R}^{3}$.

## Hint

Check each inner product axiom. Symmetry and positive definiteness are the ones to test first, and a single counterexample refutes an axiom.

## Solution

An inner product must be symmetric, bilinear, and positive definite. Write $h$ out in both orders:

$$h(p, q) = p_{1}q_{2} + 3p_{2}q_{3} + 4p_{3}q_{1}, \qquad h(q, p) = q_{1}p_{2} + 3q_{2}p_{3} + 4q_{3}p_{1}.$$

**Symmetry fails.** Take $p = e_{1} = (1,0,0)$ and $q = e_{2} = (0,1,0)$. Then

$$h(p, q) = 1 \cdot 1 + 0 + 0 = 1, \qquad h(q, p) = 0 \cdot 0 + 0 + 0 = 0,$$

so $h(p, q) \neq h(q, p)$.

**Positive definiteness fails too.** For $p = (1,-2,1)$,

$$h(p, p) = 1 \cdot (-2) + 3 \cdot (-2) \cdot 1 + 4 \cdot 1 \cdot 1 = -2 - 6 + 4 = -4 < 0.$$

(Also $h(p,p) = 0$ for $p = (1,-1,1) \neq 0$.)

So as printed, $h$ is **not** an inner product, and the requested proof cannot be carried out.

If the intended function was the diagonal form $h(p,q) = p_{1}q_{1} + 3p_{2}q_{2} + 4p_{3}q_{3}$, then the proof works: it is symmetric, bilinear, and $h(p,p) = p_{1}^{2} + 3p_{2}^{2} + 4p_{3}^{2} \ge 0$ with equality only when $p_{1} = p_{2} = p_{3} = 0$, since all weights are positive.
