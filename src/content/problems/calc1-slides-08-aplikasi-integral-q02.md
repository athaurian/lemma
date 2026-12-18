---
id: calc1-slides-08-aplikasi-integral-q02
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Contoh Luas Daerah di Bawah Sumbu-x
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 2
question_label: Contoh
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q02.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 8)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The exponent of x is a stacked fraction 2/3. Its two digits sit above the baseline at the same x position with a short rule between them, as read from the span dump.
- Worked example from the slide deck. The slide's solution is a raster image that the text layer does not contain, so the solution here was re-derived and checked with SymPy.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q03
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q03
---

## Problem

Carilah luas daerah yang dibatasi oleh $y = x^{2/3} - 4$, sumbu-x, $x = -2$ dan $x = 3$.

## Hint

On the whole interval the curve stays below the x-axis, so the area is the integral of $4 - x^{2/3}$.

## Solution

For $-2 \le x \le 3$ we have $x^{2/3} \le 3^{2/3} \approx 2.08 < 4$, so $y < 0$ on the entire interval and the area is the integral of $-y$:

$$A = \int_{-2}^{3}\left(4 - x^{2/3}\right)dx = \left[4x - \frac{3}{5}x^{5/3}\right]_{-2}^{3}.$$

Since $(-2)^{5/3} = -2^{5/3}$,

$$A = \left(12 - \frac{3}{5}3^{5/3}\right) - \left(-8 + \frac{3}{5}2^{5/3}\right) = 20 - \frac{3}{5}\left(3^{5/3} + 2^{5/3}\right) \approx 14.35.$$

The area is $\boxed{20 - \frac{3}{5}\left(3^{5/3} + 2^{5/3}\right)}$ square units.
