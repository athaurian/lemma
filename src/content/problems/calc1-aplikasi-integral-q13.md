---
id: calc1-aplikasi-integral-q13
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-aplikasi-integral
question_number: 13
question_label: '4'
points: null
language: id
topics:
- integral-applications
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q13.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 32, of slide page 32 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q25
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q25
- calc1-slides-08-aplikasi-integral-q23
- calc1-slides-08-aplikasi-integral-q22
- calc1-aplikasi-integral-q11
- calc1-aplikasi-integral-q10
---

## Problem

4. Hitung panjang kurva $y = \frac{2}{3}(x^2 + 1)^{3/2}$ untuk $1 \le x \le 2$.

## Hint

Differentiate and expand $1 + (y')^2$. The expression is a perfect square, which removes the square root.

## Solution

Differentiate,

$$y' = \frac{2}{3}\cdot\frac{3}{2}(x^2 + 1)^{1/2}\cdot 2x = 2x\sqrt{x^2 + 1}.$$

Then

$$1 + (y')^2 = 1 + 4x^2(x^2 + 1) = 4x^4 + 4x^2 + 1 = \left(2x^2 + 1\right)^2.$$

Since $2x^2 + 1 > 0$, $ds = (2x^2 + 1)\,dx$ and

$$L = \int_{1}^{2}\left(2x^2 + 1\right)dx = \left[\frac{2x^3}{3} + x\right]_{1}^{2} = \left(\frac{16}{3} + 2\right) - \left(\frac{2}{3} + 1\right) = \boxed{\frac{17}{3}}.$$

The arc length is $\frac{17}{3} \approx 5.667$.
