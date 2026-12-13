---
id: calc1-aplikasi-integral-q11
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-aplikasi-integral
question_number: 11
question_label: '2'
points: null
language: id
topics:
- integral-applications
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q11.py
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
- calc1-aplikasi-integral-q13
- calc1-aplikasi-integral-q10
---

## Problem

2. Hitung panjang kurva $x = \frac{2}{3}(y - 1)^{3/2}$ untuk $1 \le y \le 4$.

## Hint

The curve is given as $x$ in terms of $y$. Compute $\frac{dx}{dy}$ and simplify $1 + \left(\frac{dx}{dy}\right)^2$ before integrating.

## Solution

Differentiate,

$$\frac{dx}{dy} = \frac{2}{3}\cdot\frac{3}{2}(y - 1)^{1/2} = (y - 1)^{1/2}.$$

Then

$$1 + \left(\frac{dx}{dy}\right)^2 = 1 + (y - 1) = y.$$

Since $y \ge 1 > 0$, $ds = \sqrt{y}\,dy$ and

$$L = \int_{1}^{4}\sqrt{y}\,dy = \left[\frac{2}{3}y^{3/2}\right]_{1}^{4} = \frac{2}{3}(8 - 1) = \boxed{\frac{14}{3}}.$$

The arc length is $\frac{14}{3} \approx 4.667$.
