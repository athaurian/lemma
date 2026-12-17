---
id: "calc1-worksheet-11-q03"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 11: Integral Tentu"
paper_slug: "calc1-worksheet-11"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-11-q03.py"
source_files:
  - "calc_01/worksheets/worksheet_11_reg.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Recovered on 2026-12-17 from 300 dpi render crops of the embedded equation images on page 4. The native rasters are small, so each glyph was checked against its pixel mask, and hosted math-OCR agreed with the final reading."
---

## Problem

3. Tentukan integral tentu berikut ini menggunakan definisi-nya (integral Riemann). Anda bebas memilih menggunakan tipe jumlahan Riemann (kanan, kiri, atau midpoint).

a. $\int_3^7 (4x + 6)\,dx$

b. $\int_{-3}^{5} (24 - 2x - x^2)\,dx$

## Hint

Write each integral as a limit of Riemann sums. Split the integrand into a constant term, a linear term and a quadratic term, use $\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$ and $\sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$, then let $n \to \infty$.

## Solution

**a.** For $f(x) = 4x + 6$ on $[3,7]$, take $n$ equal subintervals. Then

$$\Delta x = \frac{7-3}{n} = \frac{4}{n}, \qquad x_i = 3 + \frac{4i}{n}.$$

Using the right endpoint of each subinterval,

$$R_n = \sum_{i=1}^{n} f(x_i)\,\Delta x = \frac{4}{n}\sum_{i=1}^{n}\left(4\left(3+\frac{4i}{n}\right)+6\right) = \frac{4}{n}\sum_{i=1}^{n}\left(18+\frac{16i}{n}\right).$$

With $\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$,

$$R_n = \frac{4}{n}\left(18n + \frac{16}{n}\cdot\frac{n(n+1)}{2}\right) = 72 + 32\cdot\frac{n+1}{n}.$$

So

$$\int_3^7 (4x+6)\,dx = \lim_{n\to\infty} R_n = 72 + 32 = \boxed{104}.$$

As a check, the Fundamental Theorem of Calculus evaluates it as $\left[2x^2+6x\right]_3^7 = (98+42)-(18+18) = 104$.

**b.** For $f(x) = 24 - 2x - x^2$ on $[-3,5]$ and $n$ equal subintervals,

$$\Delta x = \frac{5-(-3)}{n} = \frac{8}{n}, \qquad x_i = -3 + \frac{8i}{n}.$$

The right Riemann sum is

$$R_n = \frac{8}{n}\sum_{i=1}^{n}\left(24 - 2\left(-3+\frac{8i}{n}\right) - \left(-3+\frac{8i}{n}\right)^2\right) = \frac{8}{n}\sum_{i=1}^{n}\left(21 + \frac{32i}{n} - \frac{64i^2}{n^2}\right).$$

Using $\sum i = \frac{n(n+1)}{2}$ and $\sum i^2 = \frac{n(n+1)(2n+1)}{6}$,

$$R_n = \frac{8}{n}\left(21n + \frac{32}{n}\cdot\frac{n(n+1)}{2} - \frac{64}{n^2}\cdot\frac{n(n+1)(2n+1)}{6}\right) = 168 + 128\cdot\frac{n+1}{n} - \frac{256}{3}\cdot\frac{(n+1)(2n+1)}{n^2}.$$

Taking the limit,

$$\int_{-3}^{5} (24-2x-x^2)\,dx = 168 + 128 - \frac{512}{3} = \frac{376}{3} = \boxed{125\frac{1}{3}}.$$

As a check, $\left[24x - x^2 - \frac{x^3}{3}\right]_{-3}^{5} = \left(120-25-\frac{125}{3}\right) - \left(-72-9+9\right) = \frac{376}{3}$.
