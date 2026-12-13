---
id: calc1-slides-08-aplikasi-integral-q28
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 28
question_label: '7'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q28.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The radicals over the two 5s and over the 3 are drawn as vector rules in the slide, which is why the text layer omits them. Their extents were measured from the page geometry and cover only the 5, the 5 and the 3.
- The parentheses around 2t - 2 are drawn as vector glyphs in the slide and are omitted from the text layer.
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The two phase constants 2 and sqrt(3) differ, so the speed is not constant and the length integral has no elementary closed form. It is evaluated numerically.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q27
- calc1-aplikasi-integral-q16
- calc1-aplikasi-integral-q15
---

## Problem

Hitung panjang kurva yang dibentuk oleh persamaan parametrik $x = \sqrt{5}\sin(2t - 2)$, $y = \sqrt{5}\cos(2t - \sqrt{3})$, untuk $0 \le t \le \frac{\pi}{4}$.

## Hint

Differentiate both coordinates and integrate the speed. The phases of the two trigonometric terms differ, so the speed does not simplify to a constant.

## Solution

The derivatives are

$$\frac{dx}{dt} = 2\sqrt{5}\cos(2t - 2), \qquad \frac{dy}{dt} = -2\sqrt{5}\sin(2t - \sqrt{3}).$$

The speed is

$$\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2} = 2\sqrt{5}\sqrt{\cos^2(2t - 2) + \sin^2(2t - \sqrt{3})}.$$

The arguments differ by $2 - \sqrt{3} \approx 0.268$, so the radical does not reduce to 1. The arc length is

$$L = 2\sqrt{5}\int_{0}^{\pi/4}\sqrt{\cos^2(2t - 2) + \sin^2(2t - \sqrt{3})}\,dt \approx \boxed{3.25},$$

evaluated numerically.
