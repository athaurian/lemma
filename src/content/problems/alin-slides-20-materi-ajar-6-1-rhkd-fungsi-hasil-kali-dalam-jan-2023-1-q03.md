---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 3
question_label: "Apa sebenarnya hasil kali titik?"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide activity from the Fungsi Hasil Kali Dalam deck. No rubric or answer key exists."
  - "The slide prints $(2, 8).(1, -2) = 14$, but the correct value is $-14$. The typo is preserved verbatim in the statement and corrected in the solution."
  - "Academic year and term are not printed on the slides."
---

## Problem

Apa sebenarnya hasil kali titik?

Contoh di $\mathbb{R}^{2}$

- $(2, 8).(1, -2) = 14$
- $\mathbf{a} = (1, 0)$, $\mathbf{b} = (1, 9)$, maka $\mathbf{a}.\mathbf{b} = 1$

Buatlah beberapa contoh di $\mathbb{R}^{3}$ dan $\mathbb{R}^{7}$

## Hint

Use $\mathbf{a}\cdot\mathbf{b} = a_1b_1 + \dots + a_nb_n$ and pick vectors with a few zero and negative entries so the arithmetic stays easy to check.

## Solution

In $\mathbb{R}^3$ take $\mathbf{u} = (2, -1, 3)$ and $\mathbf{v} = (4, 5, -2)$. Then
$$\mathbf{u}\cdot\mathbf{v} = 2\cdot4 + (-1)\cdot5 + 3\cdot(-2) = 8 - 5 - 6 = -3.$$

In $\mathbb{R}^7$ take $\mathbf{u} = (1, 2, 3, 4, 5, 6, 7)$ and $\mathbf{v} = (1, -1, 1, -1, 1, -1, 1)$. Then
$$\mathbf{u}\cdot\mathbf{v} = 1 - 2 + 3 - 4 + 5 - 6 + 7 = 4.$$

The two printed examples in $\mathbb{R}^2$ are worth checking. For $\mathbf{a} = (1,0)$ and $\mathbf{b} = (1,9)$ the product is $1\cdot1 + 0\cdot9 = 1$, as printed. But $(2,8)\cdot(1,-2) = 2\cdot1 + 8\cdot(-2) = 2 - 16 = -14$, so the printed value $14$ is a sign typo.
