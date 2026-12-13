---
id: calc1-slides-08-aplikasi-integral-q22
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Panjang Kurva
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 22
question_label: '1'
points: null
language: id
topics:
- integral-applications
- integration-techniques
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q22.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 32)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The parentheses around sec x and around x are drawn as vector glyphs in the slide, which is why the text layer omits them. Their extents were measured from the page geometry.
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The same exercise appears in the assignment document unit calc1-aplikasi-integral. The dedupe pass links the two entries.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q25
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q25
- calc1-slides-08-aplikasi-integral-q23
- calc1-aplikasi-integral-q13
- calc1-aplikasi-integral-q11
- calc1-aplikasi-integral-q10
---

## Problem

Hitung panjang kurva $y = \ln(\sec(x))$ untuk $0 \le x \le \frac{\pi}{4}$.

## Hint

Differentiate to find $y' = \tan x$, then use $1 + \tan^2 x = \sec^2 x$.

## Solution

By the chain rule,

$$y' = \frac{\sec x \tan x}{\sec x} = \tan x, \qquad 1 + (y')^2 = 1 + \tan^2 x = \sec^2 x.$$

On $[0, \pi/4]$ we have $\sec x > 0$, so $\sqrt{\sec^2 x} = \sec x$ and

$$L = \int_{0}^{\pi/4}\sec x\,dx = \left[\ln\left|\sec x + \tan x\right|\right]_{0}^{\pi/4} = \ln\left(\sqrt{2} + 1\right) - \ln(1) = \ln\left(1 + \sqrt{2}\right).$$

The arc length is $\boxed{\ln(1 + \sqrt{2})} \approx 0.8814$ units.
