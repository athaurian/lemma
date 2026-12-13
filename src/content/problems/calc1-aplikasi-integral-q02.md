---
id: calc1-aplikasi-integral-q02
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-aplikasi-integral
question_number: 2
question_label: '2'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q02.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 15)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 15, of slide page 15 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q15
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q15
- calc1-slides-08-aplikasi-integral-q14
- calc1-aplikasi-integral-q03
---

## Problem

2. Carilah luas daerah yang dibatasi oleh $y = x^2 + 2x - 3$ dan ruas sumbu-x.

## Hint

Factor the quadratic to locate its x-intercepts. Between the roots the parabola lies below the x-axis, so integrate the negative of the function there.

## Solution

Factor the function,

$$y = x^2 + 2x - 3 = (x + 3)(x - 1),$$

with intercepts $x = -3$ and $x = 1$. On $(-3, 1)$ the parabola is negative, for example $y(0) = -3$. The area between the curve and the x-axis is

$$A = -\int_{-3}^{1} \left(x^2 + 2x - 3\right)\,dx = -\left[\frac{x^3}{3} + x^2 - 3x\right]_{-3}^{1}.$$

At the upper endpoint, $\frac{1}{3} + 1 - 3 = -\frac{5}{3}$. At the lower endpoint, $-9 + 9 + 9 = 9$. Subtracting,

$$A = -\left(-\frac{5}{3} - 9\right) = \frac{32}{3}.$$

The area is $\boxed{\frac{32}{3}}$ square units.
