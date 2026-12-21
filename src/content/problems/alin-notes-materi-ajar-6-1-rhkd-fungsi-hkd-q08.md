---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 8
question_label: "Sifat hasil kali titik di Rn (4)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

a. Hitunglah $\mathbf{a} \cdot \mathbf{a}$ nyatakan dalam hasil kali titik
b. Kapan $\mathbf{a} \cdot \mathbf{a} = 0$?

## Hint

Write $\mathbf{a}$ in coordinates and multiply each coordinate by itself. Then use the fact that a sum of squares of real numbers cannot be zero unless every square is zero.

## Solution

a. Let $\mathbf{a} = (a_1, \dots, a_n)$. Then

$$\mathbf{a} \cdot \mathbf{a} = a_1a_1 + a_2a_2 + \cdots + a_na_n = a_1^2 + a_2^2 + \cdots + a_n^2.$$

So $\mathbf{a} \cdot \mathbf{a} = \|\mathbf{a}\|^2$, the square of the length of $\mathbf{a}$.

b. The value $\mathbf{a} \cdot \mathbf{a}$ is a sum of squares $a_1^2 + \cdots + a_n^2$, and every square is nonnegative. Such a sum equals $0$ exactly when each term is $0$, that is, when $a_1 = \cdots = a_n = 0$. Hence

$$\mathbf{a} \cdot \mathbf{a} = 0 \iff \mathbf{a} = \mathbf{0}.$$

For example, in $R^3$ with $\mathbf{a} = (2, -3, 1)$ we get $\mathbf{a} \cdot \mathbf{a} = 4 + 9 + 1 = 14$, while $(0,0,0) \cdot (0,0,0) = 0$. This is the positivity property of the dot product.
