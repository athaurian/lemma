---
id: calc1-slides-08-aplikasi-integral-q29
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Area Permukaan Benda Putar
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 29
question_label: '1'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q29.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 38)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The radical over 9 - x^2 is drawn as a vector rule in the slide, which is why the text layer omits it. Its extent was measured from the page geometry and covers 9 - x^2.
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The same exercise appears in the assignment document unit calc1-aplikasi-integral. The dedupe pass links the two entries.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-aplikasi-integral-q17
---

## Problem

Hitung luas permukaan benda putar yang diperoleh dari pemutaran $y = \sqrt{9 - x^2}$ dengan $-2 \le x \le 2$ mengelilingi sumbu-x.

## Hint

The curve is an arc of the circle $x^2 + y^2 = 9$. Compute $y\sqrt{1 + (y')^2}$ and watch it simplify to a constant.

## Solution

Differentiate,

$$y' = \frac{-x}{\sqrt{9 - x^2}}, \qquad 1 + (y')^2 = 1 + \frac{x^2}{9 - x^2} = \frac{9}{9 - x^2}.$$

The curve is positive on $[-2, 2]$, so

$$y\sqrt{1 + (y')^2} = \sqrt{9 - x^2}\cdot\frac{3}{\sqrt{9 - x^2}} = 3.$$

The surface area is

$$S = 2\pi\int_{-2}^{2}3\,dx = 2\pi\cdot 3\cdot 4 = 24\pi.$$

The surface area is $\boxed{24\pi} \approx 75.40$ square units.
