---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q122"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 62
question_label: "62"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$|\mathbf{a}|^{2} = \mathbf{a} \cdot \mathbf{a}$'
  - key: "b"
    text: '$|k\mathbf{a}| = k|\mathbf{a}|$'
  - key: "c"
    text: '$|\mathbf{a} - \mathbf{b}|^{2} = |\mathbf{a}|^{2} + |\mathbf{b}|^{2} - 2|\mathbf{a}||\mathbf{b}|$'
  - key: "d"
    text: '$|\mathbf{a}| + |\mathbf{b}| = |\mathbf{a} + \mathbf{b}|$'
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 40)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: a is selected and highlighted."
---

## Problem

Berikut ini sifat panjang vektor di ruang Euclid adalah...

a. $|\mathbf{a}|^{2} = \mathbf{a} \cdot \mathbf{a}$

b. $|k\mathbf{a}| = k|\mathbf{a}|$

c. $|\mathbf{a} - \mathbf{b}|^{2} = |\mathbf{a}|^{2} + |\mathbf{b}|^{2} - 2|\mathbf{a}||\mathbf{b}|$

d. $|\mathbf{a}| + |\mathbf{b}| = |\mathbf{a} + \mathbf{b}|$

## Hint

Check each identity against $|\mathbf{a}| = \sqrt{\mathbf{a} \cdot \mathbf{a}}$ and test edge cases such as $k < 0$ or parallel vectors.

## Solution

- a. is the definition: $|\mathbf{a}|^{2} = \mathbf{a} \cdot \mathbf{a}$.
- b. fails for $k < 0$, the correct identity is $|k\mathbf{a}| = |k||\mathbf{a}|$.
- c. is not general: the correct expansion is $|\mathbf{a} - \mathbf{b}|^{2} = |\mathbf{a}|^{2} + |\mathbf{b}|^{2} - 2\langle \mathbf{a}, \mathbf{b} \rangle$, and $\langle \mathbf{a}, \mathbf{b} \rangle \neq |\mathbf{a}||\mathbf{b}|$ unless the vectors are parallel.
- d. is the equality case of the triangle inequality, false in general: with $\mathbf{a} = (1,0)$ and $\mathbf{b} = (0,1)$, $1 + 1 \neq \sqrt{2}$.

The answer is **a**.
