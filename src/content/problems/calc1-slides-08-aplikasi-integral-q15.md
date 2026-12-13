---
id: calc1-slides-08-aplikasi-integral-q15
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 15
question_label: '3'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q15.py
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
- calc1-slides-08-aplikasi-integral-q14
- calc1-aplikasi-integral-q03
- calc1-aplikasi-integral-q02
---

## Problem

Carilah luas daerah yang dibatasi oleh $y = x^3 - x^2 - 6x$ dan ruas sumbu-x.

## Hint

Factor the cubic as $x(x - 3)(x + 2)$. It changes sign at each root, so split the integral at $x = 0$ and add the absolute values.

## Solution

Factor,

$$y = x\left(x^2 - x - 6\right) = x(x - 3)(x + 2),$$

so the zeros are $x = -2$, $x = 0$ and $x = 3$. Testing a point in each interval, $y > 0$ on $(-2, 0)$ and $y < 0$ on $(0, 3)$. With $F(x) = \frac{x^4}{4} - \frac{x^3}{3} - 3x^2$,

$$A = \int_{-2}^{0}y\,dx - \int_{0}^{3}y\,dx = \left(F(0) - F(-2)\right) - \left(F(3) - F(0)\right).$$

Here $F(0) = 0$, $F(-2) = 4 + \frac{8}{3} - 12 = -\frac{16}{3}$ and $F(3) = \frac{81}{4} - 9 - 27 = -\frac{63}{4}$. Therefore

$$A = \frac{16}{3} + \frac{63}{4} = \frac{64 + 189}{12} = \boxed{\frac{253}{12}}.$$

The area is $\frac{253}{12}$ square units.
