---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 7
question_label: "Contoh 2.5"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 2.5: jarak dua suku banyak

Berdasarkan definisi hasil kali dalam di $P^3$: $\langle \mathbf{p}, \mathbf{q} \rangle = a_0b_0 + a_1b_1 + a_2b_2 + a_3b_3$ dengan
$$\mathbf{p} = a_0 + a_1x + a_2x^2 + a_3x^3, \qquad \mathbf{q} = b_0 + b_1x + b_2x^2 + b_3x^3.$$

Berapa jarak dari $\mathbf{p}$ ke $\mathbf{q}$ dengan $\mathbf{p} = 2 + x + x^3$ dan $\mathbf{q} = 1 + 3x + x^2$?

## Hint

The distance is $d(\mathbf{p},\mathbf{q}) = \lVert \mathbf{p}-\mathbf{q} \rVert$. Form the difference polynomial, then take the square root of the sum of the squares of its coefficients.

## Solution

$$\mathbf{p} - \mathbf{q} = (2-1) + (1-3)x + (0-1)x^2 + (1-0)x^3 = 1 - 2x - x^2 + x^3.$$

The coefficient inner product of $\mathbf{p}-\mathbf{q}$ with itself is the sum of the squared coefficients:
$$\langle \mathbf{p}-\mathbf{q}, \mathbf{p}-\mathbf{q} \rangle = 1^2 + (-2)^2 + (-1)^2 + 1^2 = 1 + 4 + 1 + 1 = 7.$$

Therefore
$$d(\mathbf{p},\mathbf{q}) = \lVert \mathbf{p}-\mathbf{q} \rVert = \sqrt{7}.$$

The slide prints $= \sqrt{1+4+1+1} = \sqrt{7}$.
