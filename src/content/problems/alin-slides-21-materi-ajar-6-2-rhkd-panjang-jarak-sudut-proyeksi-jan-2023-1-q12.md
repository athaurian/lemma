---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 12
question_label: "Latihan 3.1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Panjang, Jarak, Sudut, Proyeksi deck. The slide prints the answer, but there is no official rubric."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 3.1: cosinus sudut dua vektor

Diberikan $\mathbf{u} = (0, 1, 0)$, $\mathbf{v} = (2, 1, 2)$ di ruang Euclid:
$$\langle \mathbf{u}, \mathbf{v} \rangle = u_1v_1 + u_2v_2 + u_3v_3$$

Tentukan cosinus sudut antara $\mathbf{u}$ dan $\mathbf{v}$.

## Hint

Use $\cos\alpha = \dfrac{\langle \mathbf{u}, \mathbf{v} \rangle}{\lVert \mathbf{u} \rVert\,\lVert \mathbf{v} \rVert}$ with the Euclidean norms.

## Solution

The numerator is
$$\langle \mathbf{u}, \mathbf{v} \rangle = 0\cdot 2 + 1\cdot 1 + 0\cdot 2 = 1.$$
The norms are $\lVert \mathbf{u} \rVert = 1$ and $\lVert \mathbf{v} \rVert = \sqrt{2^2+1^2+2^2} = 3$. Hence
$$\cos\alpha = \frac{1}{1\cdot 3} = \frac{1}{3}.$$

The slide prints the same value.
