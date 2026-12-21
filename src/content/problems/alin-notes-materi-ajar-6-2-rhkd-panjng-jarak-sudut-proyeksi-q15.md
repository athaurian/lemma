---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 15
question_label: "Latihan 3.2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints 2/3, obtained with the Euclidean norms 1 and 3 in the denominator. In the weighted inner product space the norms are sqrt(2) and 3 sqrt(2), so the correct cosine is 1/3."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan $\mathbf{u} = (0, 1, 0)$, $\mathbf{v} = (2, 1, 2)$ dengan hasil kali dalam berbobot di $R^n$ didefinisikan sebagai berikut:
$$\langle\mathbf{u}, \mathbf{v}\rangle = 1u_1v_1 + 2u_2v_2 + 3u_3v_3.$$
Tentukan cosinus sudut di ruang hasil kali dalam $R^3$ dengan fungsi hasil kali dalam didefinisikan di atas.

## Hint

The norm in this space is the one induced by the weighted inner product, not the Euclidean norm. Compute $\|\mathbf{u}\| = \sqrt{1u_1^2 + 2u_2^2 + 3u_3^2}$ and likewise for $\mathbf{v}$.

## Solution

$$\langle\mathbf{u},\mathbf{v}\rangle = 1\cdot 0\cdot 2 + 2\cdot 1\cdot 1 + 3\cdot 0\cdot 2 = 2.$$
The induced norms are
$$\|\mathbf{u}\| = \sqrt{1\cdot 0^2 + 2\cdot 1^2 + 3\cdot 0^2} = \sqrt{2},$$
$$\|\mathbf{v}\| = \sqrt{1\cdot 2^2 + 2\cdot 1^2 + 3\cdot 2^2} = \sqrt{4 + 2 + 12} = \sqrt{18} = 3\sqrt{2}.$$
Hence
$$\cos\alpha = \frac{\langle\mathbf{u},\mathbf{v}\rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} = \frac{2}{\sqrt{2}\cdot 3\sqrt{2}} = \frac{2}{6} = \frac{1}{3}.$$

The slide prints $\frac{2}{3}$ because it uses the Euclidean norms $1$ and $3$ in the denominator. With the norms induced by the weighted inner product the value is $\frac{1}{3}$.
