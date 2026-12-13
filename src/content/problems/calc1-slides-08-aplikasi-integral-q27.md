---
id: calc1-slides-08-aplikasi-integral-q27
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 27
question_label: '6'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q27.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The parentheses around t - 5 are drawn as vector glyphs in the slide, which is why the text layer reads only t-5. Their extent was measured from the page geometry and they close after the 5.
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The phase difference between the two trigonometric arguments is 5, not a multiple of pi/2, so the speed is not constant and the length integral has no elementary closed form. It is evaluated numerically.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q28
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q28
- calc1-aplikasi-integral-q16
- calc1-aplikasi-integral-q15
---

## Problem

Hitung panjang kurva yang dibentuk oleh persamaan parametrik $x = 4\sin(t)$, $y = 4\cos(t - 5)$, untuk $0 \le t \le \pi$.

## Hint

For a parametric curve integrate the speed $\sqrt{(dx/dt)^2 + (dy/dt)^2}$.

## Solution

The derivatives are

$$\frac{dx}{dt} = 4\cos t, \qquad \frac{dy}{dt} = -4\sin(t - 5).$$

The speed is

$$\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2} = 4\sqrt{\cos^2 t + \sin^2(t - 5)}.$$

The two arguments differ by 5, which is not a multiple of $\pi/2$, so $\cos^2 t + \sin^2(t - 5)$ is not identically 1 and the integral has no elementary closed form. The arc length is

$$L = 4\int_{0}^{\pi}\sqrt{\cos^2 t + \sin^2(t - 5)}\,dt \approx \boxed{11.53},$$

evaluated numerically.
