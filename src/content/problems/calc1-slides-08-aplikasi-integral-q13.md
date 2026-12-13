---
id: calc1-slides-08-aplikasi-integral-q13
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 13
question_label: '1'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q13.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 15)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The same exercise appears in the assignment document unit calc1-aplikasi-integral. The dedupe pass links the two entries.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-aplikasi-integral-q01
---

## Problem

Carilah luas daerah yang dibatasi oleh $y = x^3 - x + 2$, ruas sumbu-x antara $x = -1$ dan $x = 2$.

## Hint

The cubic stays above the x-axis on the interval, so the area is the plain integral of the function.

## Solution

The critical points satisfy $y' = 3x^2 - 1 = 0$, so $x = \pm 1/\sqrt{3}$. At $x = 1/\sqrt{3}$,

$$y = \frac{1}{3\sqrt{3}} - \frac{1}{\sqrt{3}} + 2 = 2 - \frac{2}{3\sqrt{3}} > 0.$$

The curve is positive on $[-1, 2]$, so

$$A = \int_{-1}^{2}\left(x^3 - x + 2\right)dx = \left[\frac{x^4}{4} - \frac{x^2}{2} + 2x\right]_{-1}^{2}.$$

At $x = 2$ the bracket is $4 - 2 + 4 = 6$, and at $x = -1$ it is $\frac{1}{4} - \frac{1}{2} - 2 = -\frac{9}{4}$. The area is

$$A = 6 + \frac{9}{4} = \boxed{\frac{33}{4}}.$$
