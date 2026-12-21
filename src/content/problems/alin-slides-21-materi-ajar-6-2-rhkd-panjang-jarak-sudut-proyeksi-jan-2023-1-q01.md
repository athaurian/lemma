---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 1
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 1:

(a) $\mathbf{u} = (2, 3, 1)$ di ruang Euclid $\mathbb{R}^{3}$

(b) $\mathbf{u} = (2, 3, 1)$ di $\mathbb{R}^{3}$ dengan hasil kali dalam berbobot, bobot $2, 1, 1$ berturut-turut.

## Hint

Use $\lVert \mathbf{u} \rVert = \sqrt{\langle \mathbf{u}, \mathbf{u} \rangle}$. In part (b) the inner product is the weighted dot product $2u_1v_1 + u_2v_2 + u_3v_3$, not the Euclidean one.

## Solution

(a) In Euclidean $\mathbb{R}^3$,
$$\lVert \mathbf{u} \rVert = \sqrt{2^2 + 3^2 + 1^2} = \sqrt{14}.$$

(b) With weights $2, 1, 1$ the inner product is $\langle \mathbf{u}, \mathbf{v} \rangle = 2u_1v_1 + u_2v_2 + u_3v_3$. Then
$$\langle \mathbf{u}, \mathbf{u} \rangle = 2\cdot 2^2 + 1\cdot 3^2 + 1\cdot 1^2 = 8 + 9 + 1 = 18,$$
so $\lVert \mathbf{u} \rVert = \sqrt{18} = 3\sqrt{2}$.

The same vector has different lengths because the inner product changed.
