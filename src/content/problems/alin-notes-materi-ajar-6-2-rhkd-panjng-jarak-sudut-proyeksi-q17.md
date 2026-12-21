---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 17
question_label: "Contoh 3.2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the lecture notes. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan $p = p(x) = x$ dan $q = q(x) = x^2$ di $P^3$ dengan $\langle p, q\rangle$ didefinisikan:
$$\langle p, q\rangle = \int_{-1}^{1} p(x)q(x)\,dx.$$
Tentukan apakah $p$ dan $q$ saling ortogonal.

## Hint

Two vectors are orthogonal when their inner product is zero. Compute the integral of an odd function over the symmetric interval $[-1, 1]$.

## Solution

$$\langle p, q\rangle = \int_{-1}^{1} x\cdot x^2\,dx = \int_{-1}^{1} x^3\,dx = \left[\frac{1}{4}x^4\right]_{-1}^{1} = \frac{1}{4} - \frac{1}{4} = 0.$$

Since $\langle p, q\rangle = 0$, the vectors $p$ and $q$ saling ortogonal.
