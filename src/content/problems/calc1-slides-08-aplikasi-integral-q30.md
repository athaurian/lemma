---
id: calc1-slides-08-aplikasi-integral-q30
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Area Permukaan Benda Putar
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 30
question_label: '2'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q30.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 38)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The radical over 25 - x^2 is drawn as a vector rule in the slide, which is why the text layer omits it. Its extent was measured from the page geometry and covers 25 - x^2.
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The same exercise appears in the assignment document unit calc1-aplikasi-integral. The dedupe pass links the two entries.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-aplikasi-integral-q18
---

## Problem

Carilah luas permukaan yang terbentuk dengan memutar kurva $y = \sqrt{25 - x^2}$ dengan $-2 \le x \le 3$ mengelilingi sumbu-x.

## Hint

The curve is an arc of the circle $x^2 + y^2 = 25$. As in the previous exercise, $y\sqrt{1 + (y')^2}$ is constant.

## Solution

Differentiate,

$$y' = \frac{-x}{\sqrt{25 - x^2}}, \qquad 1 + (y')^2 = 1 + \frac{x^2}{25 - x^2} = \frac{25}{25 - x^2}.$$

The curve is positive on $[-2, 3]$, so

$$y\sqrt{1 + (y')^2} = \sqrt{25 - x^2}\cdot\frac{5}{\sqrt{25 - x^2}} = 5.$$

The surface area is

$$S = 2\pi\int_{-2}^{3}5\,dx = 2\pi\cdot 5\cdot 5 = 50\pi.$$

The surface area is $\boxed{50\pi} \approx 157.08$ square units.
