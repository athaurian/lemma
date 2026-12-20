---
id: "alin-quiz-fun-03-undated-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 3 Aljabar Linier"
paper_slug: "alin-quiz-fun-03-undated"
question_number: 6
question_label: "6"
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$u.v = v.u$'
  - key: "b"
    text: '$(k u).v = k (u.v)$'
  - key: "c"
    text: '$v.v = 0$, $v.v = 0$ jika dan hanya jika $v \neq 0$'
  - key: "d"
    text: '$u.(v+w) = u.v + u.w$'
correct_choice: "c"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 9)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 9)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the problem statement and answer are recovered from the pembahasan slides."
  - "The source's recall box prints v.v = 0 for the positivity axiom (see Rubric Notes)."
  - "The slides are dated 26 April 2021 but print no academic year or term."
---

## Problem

Berikut sifat dari hasil kali titik, kecuali ...

a. $u.v = v.u$

b. $(k u).v = k (u.v)$

c. $v.v = 0$, $v.v = 0$ jika dan hanya jika $v \neq 0$

d. $u.(v+w) = u.v + u.w$

## Hint

Write the positivity property correctly: $v \cdot v \ge 0$, with equality exactly when $v = 0$.

## Solution

The dot product satisfies

1. $u \cdot v = v \cdot u$ (symmetry).
2. $(k u) \cdot v = k (u \cdot v)$ (homogeneity).
3. $u \cdot (v + w) = u \cdot v + u \cdot w$ (additivity).
4. $v \cdot v \ge 0$, and $v \cdot v = 0$ if and only if $v = 0$ (positivity).

Option c states the condition as $v \neq 0$, which is wrong: for $v \neq 0$ positivity gives $v \cdot v > 0$, while $v \cdot v = 0$ happens exactly at $v = 0$. The other options are true properties, so c is the exception.

## Rubric Notes

Official answer (verbatim): **C**.

Verbatim recall of the four properties: 1. $u.v = v.u$ (simetri), 2. $(k u).v = k (u.v)$ (homogen), 3. $u.(v + w) = u.v + u.w$ (aditif), 4. $v.v = 0$, $v.v = 0$ jika dan hanya jika $v = 0$ (positif).

[Verification Note: the source prints $v.v = 0$ at the start of property 4, where the positivity axiom is $v.v \ge 0$. The answer C is unaffected.]
