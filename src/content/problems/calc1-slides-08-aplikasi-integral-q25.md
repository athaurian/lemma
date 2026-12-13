---
id: calc1-slides-08-aplikasi-integral-q25
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 25
question_label: '4'
points: null
language: id
topics:
- integral-applications
- integration-techniques
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q25.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The parentheses around x^2 + 1 are drawn as vector glyphs in the slide, which is why the text layer omits them.
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The same exercise appears in the assignment document unit calc1-aplikasi-integral. The dedupe pass links the two entries.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q23
- calc1-slides-08-aplikasi-integral-q22
- calc1-aplikasi-integral-q13
- calc1-aplikasi-integral-q11
- calc1-aplikasi-integral-q10
---

## Problem

Hitung panjang kurva $y = \frac{2}{3}(x^2 + 1)^{3/2}$ untuk $1 \le x \le 2$.

## Hint

Differentiate, then check that $1 + (y')^2$ is a perfect square.

## Solution

The derivative is

$$y' = 2x\sqrt{x^2 + 1}, \qquad (y')^2 = 4x^2\left(x^2 + 1\right) = 4x^4 + 4x^2.$$

Adding 1,

$$1 + (y')^2 = 4x^4 + 4x^2 + 1 = \left(2x^2 + 1\right)^2,$$

so $\sqrt{1 + (y')^2} = 2x^2 + 1$ on $[1, 2]$. Therefore

$$L = \int_{1}^{2}\left(2x^2 + 1\right)dx = \left[\frac{2x^3}{3} + x\right]_{1}^{2} = \left(\frac{16}{3} + 2\right) - \left(\frac{2}{3} + 1\right) = \frac{22}{3} - \frac{5}{3} = \boxed{\frac{17}{3}}.$$

The arc length is $\frac{17}{3}$ units.
