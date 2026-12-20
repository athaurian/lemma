---
id: "alin-quiz-fun-03-undated-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 3 Aljabar Linier"
paper_slug: "alin-quiz-fun-03-undated"
question_number: 2
question_label: "2"
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$|a|^2 = a.a$'
  - key: "b"
    text: '$|ka| = k|a|$'
  - key: "c"
    text: '$|a| + |b| = |a + b|$'
  - key: "d"
    text: '$|a - b|^2 = |a|^2 + |b|^2 - 2|a| |b|$'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the problem statement and answer are recovered from the pembahasan slides."
  - "The correct option is marked in red in the source, with no answer letter printed."
  - "The slides are dated 26 April 2021 but print no academic year or term."
---

## Problem

Berikut ini sifat panjang vektor di ruang Euclid adalah...

a. $|a|^2 = a.a$

b. $|ka| = k|a|$

c. $|a| + |b| = |a + b|$

d. $|a - b|^2 = |a|^2 + |b|^2 - 2|a| |b|$

## Hint

Test the scalar identity with a negative scalar, and the two sum identities with two perpendicular vectors.

## Solution

By definition of the norm, $\|a\|^2 = a \cdot a$, so a is a genuine property.

- b fails for negative scalars: $\|k a\| = |k| \, \|a\|$, not $k \|a\|$. With $k = -1$ and $a \neq 0$, the left side is $\|a\|$ while the right side is $-\|a\|$.
- c is only the equality case of the triangle inequality. For $a = (1,0)$ and $b = (0,1)$, $\|a\| + \|b\| = 2$ but $\|a + b\| = \sqrt{2}$.
- d would require $a \cdot b = \|a\| \|b\|$. In general $\|a - b\|^2 = \|a\|^2 + \|b\|^2 - 2 a \cdot b$, and $a \cdot b = \|a\| \|b\|$ only when $a$ and $b$ point the same way.

So the only statement that is always true is a.

## Rubric Notes

Official answer (marked in red in the source): **a. $|a|^2 = a.a$**.

Verbatim explanation: Panjang vektor $\vec{a} = |\vec{a}| = \sqrt{a_1^2 + a_2^2}$. dot product: $\vec{a} \cdot \vec{b} = (a_1 \times b_1) + (a_2 \times b_2) + (a_3 \times b_3)$. maka, $|a|^2 = a_1^2 + a_2^2 = (a_1 \times a_1) + (a_2 \times a_2)$ ====> sesuai dengan rumus dot product.
