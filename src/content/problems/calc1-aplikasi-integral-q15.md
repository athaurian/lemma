---
id: calc1-aplikasi-integral-q15
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-aplikasi-integral
question_number: 15
question_label: '6'
points: null
language: id
topics:
- integral-applications
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q15.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 32, of slide page 32 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q28
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q28
- calc1-slides-08-aplikasi-integral-q27
- calc1-aplikasi-integral-q16
---

## Problem

6. Hitung panjang kurva yang dibentuk oleh persamaan parametrik $x = 4\sin(t)$, $y = 4\cos t - 5$, untuk $0 \le t \le \pi$.

## Hint

Use the parametric arc-length formula $L = \int\sqrt{(x')^2 + (y')^2}\,dt$. The speed turns out to be constant.

## Solution

Differentiate,

$$x'(t) = 4\cos t, \qquad y'(t) = -4\sin t.$$

Then

$$(x')^2 + (y')^2 = 16\cos^2 t + 16\sin^2 t = 16,$$

so the speed is $\sqrt{16} = 4$ and

$$L = \int_{0}^{\pi} 4\,dt = \boxed{4\pi}.$$

The curve is a semicircle of radius 4, and its arc length is $4\pi \approx 12.566$.
