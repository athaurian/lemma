---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 13
question_label: "Latihan 3.2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints cos alpha = 2/3 using the Euclidean norms 1 and 3, but the norms must come from the weighted inner product. The correct value is 1/3."
  - "Lecture slide exercise from the Panjang, Jarak, Sudut, Proyeksi deck. No official rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 3.2: cosinus sudut dua vektor

Diberikan $\mathbf{u} = (0, 1, 0)$, $\mathbf{v} = (2, 1, 2)$ dengan hasil kali dalam berbobot di $R^n$ didefinisikan sebagai berikut:
$$\langle \mathbf{u}, \mathbf{v} \rangle = 1u_1v_1 + 2u_2v_2 + 3u_3v_3$$

Tentukan cosinus sudut di ruang hasil kali dalam $R^3$ dengan fungsi hasil kali dalam didefinisikan di atas.

## Hint

The norms must come from the same weighted inner product: $\lVert \mathbf{u} \rVert = \sqrt{\langle \mathbf{u}, \mathbf{u} \rangle}$, not the Euclidean norm.

## Solution

The numerator is
$$\langle \mathbf{u}, \mathbf{v} \rangle = 1\cdot 0\cdot 2 + 2\cdot 1\cdot 1 + 3\cdot 0\cdot 2 = 2.$$

The norms are
$$\lVert \mathbf{u} \rVert = \sqrt{2\cdot 1^2} = \sqrt{2}, \qquad \lVert \mathbf{v} \rVert = \sqrt{1\cdot 2^2 + 2\cdot 1^2 + 3\cdot 2^2} = \sqrt{4+2+12} = \sqrt{18} = 3\sqrt{2}.$$

Therefore
$$\cos\alpha = \frac{2}{\sqrt{2}\cdot 3\sqrt{2}} = \frac{2}{6} = \frac{1}{3}.$$

[Verification Note: the slide prints $\frac{2}{1\cdot 3} = \frac{2}{3}$, which uses the Euclidean norms $\lVert \mathbf{u} \rVert = 1$ and $\lVert \mathbf{v} \rVert = 3$. With the weighted inner product defined on the slide, $\lVert \mathbf{u} \rVert = \sqrt{2}$ and $\lVert \mathbf{v} \rVert = 3\sqrt{2}$, so the correct cosine is $\frac{1}{3}$.]
