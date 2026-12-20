---
id: "alin-quiz-npc-kuis-rhkd-q18"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 18
question_label: "18"
points: 5
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
---

## Problem

Ada tak hingga banyak fungsi hasil kali dalam yang didefinisikan di $P^{3}$.

## Hint

Weighted evaluations at distinct points with positive weights give inner products. Can you build a family indexed by a positive parameter?

## Solution

The statement is **True**. For each $t > 0$ define

$$\langle p, q \rangle_t = p(0)q(0) + p(1)q(1) + p(2)q(2) + t\,p(3)q(3).$$

This is symmetric and bilinear, and

$$\langle p, p \rangle_t = p(0)^2 + p(1)^2 + p(2)^2 + t\,p(3)^2 \ge 0.$$

If the sum is zero, then $p$ vanishes at $0, 1, 2, 3$, and a polynomial of degree at most 3 with four distinct roots is the zero polynomial. So each $t > 0$ gives an inner product on $P^3$. Different values of $t$ give different functions, for instance $p = x(x-1)(x-2)$ has $\langle p, p \rangle_t = 36t$. Hence there are infinitely many.
