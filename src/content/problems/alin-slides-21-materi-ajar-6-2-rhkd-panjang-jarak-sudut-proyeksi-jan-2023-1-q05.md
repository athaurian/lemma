---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 5
question_label: "Contoh 2.4"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide leaves the final step as \"= ....\" so the numeric norm is completed here."
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 2.4: panjang suku banyak

$\mathbf{a} = p(x) = x^2 + 1$ di $P^3$ dengan hasil kali dalam integral tertentu di $[-1, 1]$.

Hitung panjang $\mathbf{p}$.

## Hint

Here $\langle p, q \rangle = \int_{-1}^{1} p(x)q(x)\,dx$, so compute $\sqrt{\int_{-1}^{1} (x^2+1)^2\,dx}$ by expanding the square and integrating term by term.

## Solution

$$\langle \mathbf{p}, \mathbf{p} \rangle = \int_{-1}^{1} (x^2+1)^2\,dx = \int_{-1}^{1} (x^4 + 2x^2 + 1)\,dx = \left[ \frac{x^5}{5} + \frac{2x^3}{3} + x \right]_{-1}^{1}.$$

At $x = 1$ the bracket equals $\frac{1}{5} + \frac{2}{3} + 1 = \frac{28}{15}$, and at $x = -1$ it equals $-\frac{28}{15}$. Hence
$$\langle \mathbf{p}, \mathbf{p} \rangle = \frac{28}{15} - \left(-\frac{28}{15}\right) = \frac{56}{15},$$
and
$$\lVert \mathbf{p} \rVert = \sqrt{\frac{56}{15}}.$$

The slide stops at the antiderivative, evaluated between the limits, with "= ....".
