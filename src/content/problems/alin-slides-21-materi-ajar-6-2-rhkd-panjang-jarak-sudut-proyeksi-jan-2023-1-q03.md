---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 3
question_label: "Contoh 2.2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 2.2: panjang suku banyak

$\mathbf{a} = p(x) = x^2 + 1$ di ruang hasil kali dalam $P^3$ dengan hasil kali dalam: $\langle \mathbf{p}, \mathbf{q} \rangle = a_0b_0 + 2a_1b_1 + 7a_2b_2 + 3a_3b_3$.

Hitung panjang $\mathbf{p}$.

## Hint

Write $p$ in the basis $\{1, x, x^2, x^3\}$ to read off $a_0, a_1, a_2, a_3$, then compute $\sqrt{\langle \mathbf{p}, \mathbf{p} \rangle}$ with the given weights.

## Solution

For $p(x) = 1 + 0\cdot x + 1\cdot x^2 + 0\cdot x^3$ the coefficients are $a_0 = 1$, $a_1 = 0$, $a_2 = 1$, $a_3 = 0$. Hence
$$\langle \mathbf{p}, \mathbf{p} \rangle = 1\cdot 1^2 + 2\cdot 0^2 + 7\cdot 1^2 + 3\cdot 0^2 = 8,$$
and
$$\lVert \mathbf{p} \rVert = \sqrt{8} = 2\sqrt{2}.$$

The slide prints the same computation as $\sqrt{1\cdot 1\cdot 1 + 2\cdot 0\cdot 0 + 7\cdot 1\cdot 1 + 3\cdot 0\cdot 0} = \sqrt{8} = 2\sqrt{2}$.
