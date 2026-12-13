---
id: calc1-slides-08-aplikasi-integral-q31
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Area Permukaan Benda Putar
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 31
question_label: '3'
points: null
language: id
topics:
- integral-applications
- integration-techniques
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q31.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 38)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The same exercise appears in the assignment document unit calc1-aplikasi-integral. The dedupe pass links the two entries.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-aplikasi-integral-q19
---

## Problem

Carilah luas permukaan benda putar dari kurva $y = 4 + 3x^2$ dengan $1 \le x \le 2$ yang mengelilingi sumbu-$y$.

## Hint

For revolution about the y-axis use $S = 2\pi\int x\sqrt{1 + (dy/dx)^2}\,dx$, then substitute $u = 1 + 36x^2$.

## Solution

Differentiate,

$$\frac{dy}{dx} = 6x, \qquad 1 + \left(\frac{dy}{dx}\right)^2 = 1 + 36x^2.$$

The radius of a shell at position $x$ is $x$, so

$$S = 2\pi\int_{1}^{2}x\sqrt{1 + 36x^2}\,dx.$$

With $u = 1 + 36x^2$ and $du = 72x\,dx$, the limits are $u = 37$ and $u = 145$,

$$S = \frac{2\pi}{72}\int_{37}^{145}u^{1/2}\,du = \frac{\pi}{36}\cdot\frac{2}{3}\left[u^{3/2}\right]_{37}^{145} = \frac{\pi}{54}\left(145\sqrt{145} - 37\sqrt{37}\right).$$

The surface area is $\boxed{\frac{\pi\left(145\sqrt{145} - 37\sqrt{37}\right)}{54}} \approx 88.49$ square units.
