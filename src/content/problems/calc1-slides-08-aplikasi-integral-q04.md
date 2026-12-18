---
id: calc1-slides-08-aplikasi-integral-q04
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: 'Contoh 1 Luas Daerah di Antara Dua Kurva: Pengirisan Tegak'
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 4
question_label: Contoh 1
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q04.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 12)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Worked example from the slide deck. The slide's solution is a raster image that the text layer does not contain, so the solution here was re-derived and checked with SymPy.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q05
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q05
---

## Problem

Carilah luas daerah di antara kurva $y = x^4$ dan $y = 2x - x^2$.

## Hint

Find the intersection points first, then integrate the upper curve minus the lower curve between them.

## Solution

At an intersection $x^4 = 2x - x^2$, so

$$x^4 + x^2 - 2x = x\left(x^3 + x - 2\right) = x(x - 1)\left(x^2 + x + 2\right) = 0.$$

The quadratic factor has no real roots, so the curves meet at $x = 0$ and $x = 1$. On $(0, 1)$ the parabola is above the quartic, for example at $x = 1/2$ where $2x - x^2 = 3/4$ and $x^4 = 1/16$. Hence

$$A = \int_{0}^{1}\left(2x - x^2 - x^4\right)dx = \left[x^2 - \frac{x^3}{3} - \frac{x^5}{5}\right]_{0}^{1} = 1 - \frac{1}{3} - \frac{1}{5} = \frac{7}{15}.$$

The area is $\boxed{\frac{7}{15}}$ square units.
