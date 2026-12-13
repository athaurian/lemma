---
id: calc1-slides-08-aplikasi-integral-q23
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 23
question_label: '2'
points: null
language: id
topics:
- integral-applications
- integration-techniques
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q23.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The parentheses around y - 1 are drawn as vector glyphs in the slide, which is why the text layer omits them.
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The same exercise appears in the assignment document unit calc1-aplikasi-integral. The dedupe pass links the two entries.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q25
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q25
- calc1-slides-08-aplikasi-integral-q22
- calc1-aplikasi-integral-q13
- calc1-aplikasi-integral-q11
- calc1-aplikasi-integral-q10
---

## Problem

Hitung panjang kurva $x = \frac{2}{3}(y - 1)^{3/2}$ untuk $1 \le y \le 4$.

## Hint

Here $x$ is given as a function of $y$, so use $L = \int\sqrt{1 + (dx/dy)^2}\,dy$.

## Solution

Differentiate with respect to $y$,

$$\frac{dx}{dy} = (y - 1)^{1/2} = \sqrt{y - 1}, \qquad 1 + \left(\frac{dx}{dy}\right)^2 = 1 + (y - 1) = y.$$

Since $y \ge 1$,

$$L = \int_{1}^{4}\sqrt{y}\,dy = \left[\frac{2}{3}y^{3/2}\right]_{1}^{4} = \frac{2}{3}(8 - 1) = \boxed{\frac{14}{3}}.$$

The arc length is $\frac{14}{3}$ units.
