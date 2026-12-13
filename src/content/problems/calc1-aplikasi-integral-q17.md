---
id: calc1-aplikasi-integral-q17
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Area Permukaan Benda Putar
paper_slug: calc1-aplikasi-integral
question_number: 17
question_label: '1'
points: null
language: id
topics:
- integral-applications
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q17.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 38)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 38, of slide page 38 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- The radical in sqrt(9 - x^2) is drawn as a vector rule in the slide, so the text layer omits it. Its extent was measured from the page geometry and covers 9 - x^2.
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q29
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q29
---

## Problem

1. Hitung luas permukaan benda putar yang diperoleh dari pemutaran $y = \sqrt{9 - x^2}$ dengan $-2 \le x \le 2$ mengelilingi sumbu-x.

## Hint

Use $S = 2\pi\int y\sqrt{1 + (y')^2}\,dx$. The curve is a circle, and the square root simplifies dramatically.

## Solution

Differentiate,

$$y' = \frac{-x}{\sqrt{9 - x^2}}, \qquad 1 + (y')^2 = 1 + \frac{x^2}{9 - x^2} = \frac{9}{9 - x^2}.$$

On $-2 \le x \le 2$ the curve is above the x-axis, so

$$\sqrt{1 + (y')^2} = \frac{3}{\sqrt{9 - x^2}}.$$

Then

$$S = 2\pi\int_{-2}^{2}\sqrt{9 - x^2}\cdot\frac{3}{\sqrt{9 - x^2}}\,dx = 6\pi\int_{-2}^{2}dx = 6\pi\cdot 4 = 24\pi.$$

The surface area is $\boxed{24\pi} \approx 75.40$ square units.
