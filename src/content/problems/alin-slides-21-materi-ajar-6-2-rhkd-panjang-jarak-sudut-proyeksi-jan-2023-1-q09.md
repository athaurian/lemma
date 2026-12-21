---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 9
question_label: "Latihan 2.2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints a short answer key (S, B, S) for items 1-3 and only case hints for item 4. The full characterization of item 4 is derived here."
  - "Lecture slide exercise from the Panjang, Jarak, Sudut, Proyeksi deck. No official rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 2.2

1. B/S Panjang vektor bisa nol, negative atau positif.
2. B/S vektor nol adalah satu-satunya vektor dengan panjang nol.
3. B/S panjang vektor $k\mathbf{a} = k \times |\mathbf{a}|$ ($k$ skalar).

4\. Kapan panjang $\mathbf{a} + \mathbf{b} =$ panjang $\mathbf{a} +$ panjang $\mathbf{b}$?

## Hint

Recall $\lVert \mathbf{v} \rVert = \sqrt{\langle \mathbf{v}, \mathbf{v} \rangle} \ge 0$. For item 3 test a negative scalar. For item 4 compare $\lVert \mathbf{a}+\mathbf{b} \rVert^2$ with $(\lVert \mathbf{a} \rVert + \lVert \mathbf{b} \rVert)^2$.

## Solution

1. Salah. A length is always nonnegative: zero for the zero vector and positive otherwise.
2. Benar. $\lVert \mathbf{v} \rVert = 0$ means $\langle \mathbf{v}, \mathbf{v} \rangle = 0$, which by positive definiteness gives $\mathbf{v} = \mathbf{0}$.
3. Salah. The correct identity is $\lVert k\mathbf{a} \rVert = |k|\,\lVert \mathbf{a} \rVert$. For $k = -1$ the printed formula gives $-\lVert \mathbf{a} \rVert$.
4. Exactly when $\mathbf{a}$ and $\mathbf{b}$ point in the same direction, that is $\mathbf{b} = t\mathbf{a}$ with $t \ge 0$, or one of them is zero. If they are in the same direction the two sides are equal. If they are opposite, $\lVert \mathbf{a}+\mathbf{b} \rVert = \big| \lVert \mathbf{a} \rVert - \lVert \mathbf{b} \rVert \big|$. For non-collinear vectors the triangle inequality is strict.

The printed key gives 1. S, 2. B, 3. S, and for item 4 asks to check the same-direction, opposite-direction, and neither cases.
