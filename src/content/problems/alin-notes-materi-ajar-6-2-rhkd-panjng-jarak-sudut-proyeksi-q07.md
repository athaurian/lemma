---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 7
question_label: "Contoh 2.4"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the lecture notes. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

$\mathbf{a} = p(x) = x^2 + 1$ di $P^3$ dengan hasil kali dalam integral tertentu di $[-1, 1]$,
$$\langle p, q\rangle = \int_{-1}^{1} p(x)q(x)\,dx.$$
Tentukan panjang $p$.

## Hint

Use $\|p\| = \sqrt{\langle p, p\rangle} = \sqrt{\int_{-1}^{1} (x^2+1)^2\,dx}$ and expand $(x^2+1)^2 = x^4 + 2x^2 + 1$ before integrating.

## Solution

$$\|p\| = \sqrt{\int_{-1}^{1} (x^2+1)^2\,dx}.$$

Since $(x^2+1)^2 = x^4 + 2x^2 + 1$,
$$\int (x^4 + 2x^2 + 1)\,dx = \frac{1}{5}x^5 + \frac{2}{3}x^3 + x,$$
hence
$$\int_{-1}^{1} (x^2+1)^2\,dx = \left[\frac{1}{5}x^5 + \frac{2}{3}x^3 + x\right]_{-1}^{1} = \frac{28}{15} - \left(-\frac{28}{15}\right) = \frac{56}{15}.$$
Therefore
$$\|p\| = \sqrt{\frac{56}{15}} = \frac{2\sqrt{210}}{15} \approx 1.932.$$

As the slide notes, the same polynomial has different lengths under different inner products.
