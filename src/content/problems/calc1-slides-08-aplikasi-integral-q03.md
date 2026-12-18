---
id: calc1-slides-08-aplikasi-integral-q03
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Contoh Luas Daerah di Atas dan di Bawah Sumbu-x
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 3
question_label: Contoh
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q03.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 10)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Worked example from the slide deck. The slide's solution is a raster image that the text layer does not contain, so the solution here was re-derived and checked with SymPy.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q02
---

## Problem

Carilah luas daerah yang dibatasi oleh $y = x^3 - 3x^2 - x + 3$, sumbu-x, $x = -1$ dan $x = 2$.

## Hint

Factor the cubic to find where it changes sign, then integrate the positive and the negative part separately and add their absolute values.

## Solution

Factor by grouping,

$$y = x^2(x - 3) - (x - 3) = (x - 1)(x + 1)(x - 3).$$

On $[-1, 2]$ the zeros are $x = -1$ and $x = 1$. The cubic is positive on $(-1, 1)$ and negative on $(1, 2)$. With $F(x) = \frac{x^4}{4} - x^3 - \frac{x^2}{2} + 3x$,

$$A = \int_{-1}^{1} y\,dx - \int_{1}^{2} y\,dx = \left(F(1) - F(-1)\right) - \left(F(2) - F(1)\right).$$

The values are $F(-1) = -\frac{9}{4}$, $F(1) = \frac{7}{4}$ and $F(2) = 0$, so

$$A = \left(\frac{7}{4} + \frac{9}{4}\right) - \left(0 - \frac{7}{4}\right) = 4 + \frac{7}{4} = \frac{23}{4}.$$

The area is $\boxed{\frac{23}{4}}$ square units.
