---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q71"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 11
question_label: "11"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: 'Untuk setiap skalar $k$, $(k\mathbf{v} - \operatorname{proj}_W \mathbf{v})$ orthogonal dengan $W$'
  - key: "b"
    text: 'Jika $\mathbf{v} \in W$, maka $\operatorname{proj}_W \mathbf{v} - \mathbf{v} = \mathbf{0}$'
  - key: "c"
    text: 'Proyeksi orthogonal $\mathbf{v}$ pada $W$ berada di $W^\perp$ ($\operatorname{proj}_W \mathbf{v} \in W^\perp$)'
  - key: "d"
    text: 'Jika $\operatorname{proj}_W \mathbf{v} - \mathbf{v} = \mathbf{0}$, maka $\mathbf{v} = \mathbf{0}$'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: b is selected, no answer is highlighted."
  - "The item is flawed: a (for k not equal to 1), c and d are all false statements, while b is true. Option c is the definitional error about the projection's range."
---

## Problem

Diberikan subruang $W$ dari ruang vektor $V$ dan $\mathbf{v} \in V$. Berikut ini pernyataan yang SALAH adalah...

a. Untuk setiap skalar $k$, $(k\mathbf{v} - \operatorname{proj}_W \mathbf{v})$ orthogonal dengan $W$

b. Jika $\mathbf{v} \in W$, maka $\operatorname{proj}_W \mathbf{v} - \mathbf{v} = \mathbf{0}$

c. Proyeksi orthogonal $\mathbf{v}$ pada $W$ berada di $W^\perp$ ($\operatorname{proj}_W \mathbf{v} \in W^\perp$)

d. Jika $\operatorname{proj}_W \mathbf{v} - \mathbf{v} = \mathbf{0}$, maka $\mathbf{v} = \mathbf{0}$

## Hint

By definition $\operatorname{proj}_{W}\mathbf{v} \in W$, and it is $\mathbf{v} - \operatorname{proj}_{W}\mathbf{v}$ that lies in $W^{\perp}$.

## Solution

- c. is the definitional error: the orthogonal projection of $\mathbf{v}$ onto $W$ lies in $W$, not in $W^{\perp}$.
- b. is true: if $\mathbf{v} \in W$ then $\operatorname{proj}_{W}\mathbf{v} = \mathbf{v}$.
- a. is false for $k \neq 1$: with $W$ the $x$-axis, $\mathbf{v} = (1,1)$ and $k = 2$, $k\mathbf{v} - \operatorname{proj}_{W}\mathbf{v} = (1,2)$, which is not orthogonal to $W$.
- d. is false: every nonzero $\mathbf{v} \in W$ satisfies $\operatorname{proj}_{W}\mathbf{v} - \mathbf{v} = \mathbf{0}$ but $\mathbf{v} \neq \mathbf{0}$.

The item has more than one false statement. Option **c** is the one that misstates the projection's range.

## Rubric Notes

Source markings: the saved answer is b (a true statement), and no option is highlighted.
