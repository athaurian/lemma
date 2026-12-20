---
id: "alin-quiz-04-undated-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 5
question_label: "5"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\langle p(x), q(x) \rangle = \int p(x)q(x)\,dx$'
  - key: "b"
    text: '$\langle p(x), q(x) \rangle = p_1q_1 + p_2q_2 + p_3q_3$'
  - key: "c"
    text: '$\langle p(x), q(x) \rangle = p_0q_0 + 2p_1q_1 + 3p_2q_2 - 4p_3q_3$'
  - key: "d"
    text: '$\langle p(x), q(x) \rangle = \int_0^1 p(x)q(x)\,dx$'
correct_choice: "d"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Jika diketahui $p(x) = p_0 + p_1x + p_2x^2 + p_3x^3$ dan $q(x) = q_0 + q_1x + q_2x^2 + q_3x^3$ sembarang dua vektor di $P^3$, berikut ini yang merupakan hasil kali dalam di $P^3$ adalah...

## Hint

An inner product must be bilinear, symmetric, and positive definite. Look for the option that fails each axiom.

## Solution

Check the axioms for each candidate:

- **a.** $\int p(x)q(x)\,dx$ is an indefinite integral, so it returns a family of antiderivatives, not a single real number. It is not a function $P^3 \times P^3 \to R$.
- **b.** $p_1q_1 + p_2q_2 + p_3q_3$ ignores $p_0q_0$. The nonzero constant $p(x) = 1$ has $\langle p, p \rangle = 0$, so positive definiteness fails.
- **c.** $p_0q_0 + 2p_1q_1 + 3p_2q_2 - 4p_3q_3$ has a negative coefficient. For $p(x) = x^3$, $\langle p, p \rangle = -4 < 0$, so positivity fails.
- **d.** $\int_0^1 p(x)q(x)\,dx$ is bilinear and symmetric. Positivity: $\langle p, p \rangle = \int_0^1 p(x)^2\,dx \ge 0$, and it is $0$ only if $p(x) = 0$ for all $x \in [0,1]$, which forces the polynomial $p$ to be identically zero. Positive definiteness holds.

Only **d** is an inner product.
