---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 15
question_label: "Contoh 3.2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 3.2:

Diberikan $\mathbf{p} = p(x) = x$ dan $\mathbf{q} = q(x) = x^2$ di $P^3$ dengan $\langle \mathbf{p}, \mathbf{q} \rangle$ didefinisikan:
$$\langle \mathbf{p}, \mathbf{q} \rangle = \int_{-1}^{1} p(x)q(x)\,dx$$

Tunjukkan bahwa $\mathbf{p}$ dan $\mathbf{q}$ saling ortogonal.

## Hint

Two vectors are orthogonal when their inner product is zero. Integrate $x\cdot x^2 = x^3$ over the symmetric interval $[-1,1]$.

## Solution

$$\langle \mathbf{p}, \mathbf{q} \rangle = \int_{-1}^{1} x\cdot x^2\,dx = \int_{-1}^{1} x^3\,dx = \left[ \frac{1}{4}x^4 \right]_{-1}^{1} = \frac{1}{4} - \frac{1}{4} = 0.$$

Since the inner product is zero, $\mathbf{p}$ and $\mathbf{q}$ are orthogonal, as the slide concludes.
