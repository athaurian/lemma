---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 1
question_label: "Pre-test"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide pre-test from the Fungsi Hasil Kali Dalam deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Pre-test

Dengan menjawab pertanyaan pre-test, diharapkan pengetahuan terdahulu menjadi aktif dan membantu proses pembelajaran.

1. Bagaimana perubahan pemahaman Anda tentang vektor?
2. Apakah vektor merupakan elemen matematika yang selalu dapat digambarkan sebagai segmen garis berarah?
3. Apakah matriks merupakan vektor? Bagaimana menghitung panjang dan menentukan arahnya?
4. Apakah fungsi kontinu pada interval $[0, 1]$ merupakan vektor? Apakah panjangnya sama dengan panjang kurva (yang dipelajari di Matematika Dasar)?

## Hint

Recall that a vector is any element of a vector space, so arrows are only one possible picture. For the last question, compare the norm induced by an inner product with the arc length of a graph.

## Solution

1. The understanding widens: vectors are elements of a vector space, and arrows are only the picture for $\mathbb{R}^2$ and $\mathbb{R}^3$. Polynomials, matrices, and continuous functions are vectors too.
2. No. A vector has a coordinate tuple once a basis is fixed, but it cannot always be drawn as a directed segment. Polynomials, matrices, and functions have no natural arrow picture.
3. Yes. The $m \times n$ matrices form the vector space $M_{m\times n}$. A natural length is the Frobenius norm $\lVert A \rVert = \sqrt{\sum_{i,j} a_{ij}^2} = \sqrt{\operatorname{trace}(A^T A)}$, and for $A \neq 0$ the direction is the unit matrix $A/\lVert A \rVert$.
4. Yes. The continuous functions on $[0,1]$ form the vector space $C[0,1]$ under pointwise operations. But the inner-product length $\lVert f \rVert = \sqrt{\int_0^1 f(x)^2\,dx}$ is not the curve length $\int_0^1 \sqrt{1 + f'(x)^2}\,dx$, since $f = 0$ has norm $0$ while its graph has length $1$.

With an inner product on matrices, the angle between $A$ and $B$ is given by $\cos\theta = \langle A, B \rangle / (\lVert A \rVert\,\lVert B \rVert)$ for $\langle A, B \rangle = \operatorname{trace}(A^T B)$.
