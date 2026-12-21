---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 4
question_label: "Contoh 2.3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 2.3: panjang suku banyak

$\mathbf{a} = p(x) = x^2 + 1$ di $P^3$ dengan hasil kali dalam:
$$\langle \mathbf{p}, \mathbf{q} \rangle = 2a_0b_0 + 2a_1b_1 + a_2b_2 + a_3b_3$$
untuk setiap $\mathbf{p}$, $\mathbf{q}$ vektor di $P^3$.

Hitung panjang $\mathbf{p}$.

## Hint

The coefficients of $p(x) = x^2 + 1$ are $(1, 0, 1, 0)$. Substitute them into the weighted formula and take the square root.

## Solution

With $a_0 = 1$, $a_1 = 0$, $a_2 = 1$, $a_3 = 0$,
$$\langle \mathbf{p}, \mathbf{p} \rangle = 2\cdot 1^2 + 2\cdot 0^2 + 1\cdot 1^2 + 1\cdot 0^2 = 3,$$
so
$$\lVert \mathbf{p} \rVert = \sqrt{3}.$$

The slide prints $\sqrt{2\cdot 1\cdot 1 + 2\cdot 0\cdot 0 + 1\cdot 1\cdot 1 + 1\cdot 0\cdot 0} = \sqrt{3}$.
