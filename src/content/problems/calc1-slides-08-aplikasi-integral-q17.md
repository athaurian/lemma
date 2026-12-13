---
id: calc1-slides-08-aplikasi-integral-q17
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 17
question_label: '5'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q17.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 15)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy.
- The same exercise appears in the assignment document unit calc1-aplikasi-integral. The dedupe pass links the two entries.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q18
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q18
- calc1-slides-08-aplikasi-integral-q16
- calc1-aplikasi-integral-q06
- calc1-aplikasi-integral-q05
- calc1-aplikasi-integral-q04
---

## Problem

Carilah luas daerah di antara $y = x + 4$ dan $y = x^2 - 2$.

## Hint

Find the intersections by solving $x^2 - 2 = x + 4$, then integrate the line minus the parabola.

## Solution

The curves meet where

$$x^2 - 2 = x + 4 \quad\Longleftrightarrow\quad x^2 - x - 6 = (x - 3)(x + 2) = 0,$$

so $x = -2$ and $x = 3$. The line is above the parabola between them, for example at $x = 0$ where $x + 4 = 4$ and $x^2 - 2 = -2$. Therefore

$$A = \int_{-2}^{3}\left(x + 4 - x^2 + 2\right)dx = \int_{-2}^{3}\left(6 + x - x^2\right)dx = \left[6x + \frac{x^2}{2} - \frac{x^3}{3}\right]_{-2}^{3}.$$

At $x = 3$ the bracket is $18 + \frac{9}{2} - 9 = \frac{27}{2}$, and at $x = -2$ it is $-12 + 2 + \frac{8}{3} = -\frac{22}{3}$. The area is

$$A = \frac{27}{2} + \frac{22}{3} = \frac{81 + 44}{6} = \boxed{\frac{125}{6}}.$$
