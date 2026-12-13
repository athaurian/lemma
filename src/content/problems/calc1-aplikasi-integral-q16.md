---
id: calc1-aplikasi-integral-q16
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-aplikasi-integral
question_number: 16
question_label: '7'
points: null
language: id
topics:
- integral-applications
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q16.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 32, of slide page 32 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- The radicals in sqrt(5) and sqrt(3) are drawn as vector rules in the slide, which is why the text layer omits them. Their extents were measured from the page geometry and cover only the 5 and the 3.
- The two phase constants 2 and sqrt(3) differ, so the speed is not constant and the length integral has no elementary closed form. It is evaluated numerically.
- No rubric or answer key exists for this practice sheet. The answer was checked with mpmath in the verification script.
- No academic year or term is printed on the slide, and both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q28
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q28
- calc1-slides-08-aplikasi-integral-q27
- calc1-aplikasi-integral-q15
---

## Problem

7. Hitung panjang kurva yang dibentuk oleh persamaan parametrik $x = \sqrt{5}\sin(2t - 2)$, $y = \sqrt{5}\cos(2t - \sqrt{3})$, untuk $0 \le t \le \frac{\pi}{4}$.

## Hint

Use the parametric arc-length formula. Because the two phase constants differ, $\cos^2(2t - 2) + \sin^2(2t - \sqrt{3})$ does not collapse to 1, and the integral is evaluated numerically.

## Solution

Differentiate,

$$x'(t) = 2\sqrt{5}\cos(2t - 2), \qquad y'(t) = -2\sqrt{5}\sin(2t - \sqrt{3}).$$

Then

$$(x')^2 + (y')^2 = 20\left[\cos^2(2t - 2) + \sin^2(2t - \sqrt{3})\right],$$

and

$$L = \int_{0}^{\pi/4} 2\sqrt{5}\sqrt{\cos^2(2t - 2) + \sin^2(2t - \sqrt{3})}\,dt.$$

The angle difference between the two phases is the nonzero constant $\sqrt{3} - 2$, which prevents the square root from simplifying, and the antiderivative is not elementary. Numerical quadrature evaluates to

$$L \approx \boxed{3.2491698751}.$$

The arc length is approximately $3.249$ units.
