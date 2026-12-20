---
id: "alin-quiz-fun-03-undated-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 3 Aljabar Linier"
paper_slug: "alin-quiz-fun-03-undated"
question_number: 4
question_label: "4"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 7)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 7)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the problem statement and answer are recovered from the pembahasan slides."
  - "The multiple-choice options are not reproduced in the pembahasan, so the entry is recorded as short-answer. Only the printed answer B. sqrt(40) is available."
  - "The slides are dated 26 April 2021 but print no academic year or term."
---

## Problem

Di ruang hasil kali dalam $P^3$ dengan:

$$p = p(x) = p_0 + p_1 x + p_2 x^2 + p_3 x^3$$

$$q = q(x) = q_0 + q_1 x + q_2 x^2 + q_3 x^3$$

$$\langle p, q \rangle = p_0 q_0 + 2p_1 q_1 + 3p_2 q_2 + 4p_3 q_3$$

maka panjang $r = 1 + 2x - 3x^2 - x^3$ adalah...

## Hint

The weights in the inner product multiply the squared coefficients of $r$.

## Solution

The coefficients of $r$ are $r_0 = 1$, $r_1 = 2$, $r_2 = -3$, $r_3 = -1$. Then

$$\langle r, r \rangle = 1 \cdot r_0^2 + 2 \cdot r_1^2 + 3 \cdot r_2^2 + 4 \cdot r_3^2 = 1 \cdot 1 + 2 \cdot 4 + 3 \cdot 9 + 4 \cdot 1 = 1 + 8 + 27 + 4 = 40.$$

By definition of the norm, $\|r\| = \sqrt{\langle r, r \rangle} = \sqrt{40} = 2\sqrt{10}$.

## Rubric Notes

Official answer (verbatim): **B. $\sqrt{40}$**.

Verbatim computation: $\langle r, r \rangle = 1.1.1 + 2.2.2 + 3.(-3).(-3) + 4.(-1).(-1) = 40$.
