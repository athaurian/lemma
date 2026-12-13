---
id: calc1-slides-08-aplikasi-integral-q14
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 14
question_label: '2'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q14.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 15)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The same exercise appears in the assignment document unit calc1-aplikasi-integral. The dedupe pass links the two entries.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q15
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q15
- calc1-aplikasi-integral-q03
- calc1-aplikasi-integral-q02
---

## Problem

Carilah luas daerah yang dibatasi oleh $y = x^2 + 2x - 3$ dan ruas sumbu-x.

## Hint

Find the two x-intercepts. The parabola opens upward, so it lies below the x-axis between them and the area is the negative of the integral.

## Solution

Factor $y = (x + 3)(x - 1)$, so the parabola meets the x-axis at $x = -3$ and $x = 1$. It opens upward, so $y < 0$ on $(-3, 1)$ and

$$A = -\int_{-3}^{1}\left(x^2 + 2x - 3\right)dx = -\left[\frac{x^3}{3} + x^2 - 3x\right]_{-3}^{1}.$$

At $x = 1$ the bracket is $\frac{1}{3} + 1 - 3 = -\frac{5}{3}$, and at $x = -3$ it is $-9 + 9 + 9 = 9$. Therefore

$$A = -\left(-\frac{5}{3} - 9\right) = \frac{32}{3}.$$

The area is $\boxed{\frac{32}{3}}$ square units.
