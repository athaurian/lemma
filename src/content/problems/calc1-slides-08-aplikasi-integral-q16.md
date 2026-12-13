---
id: calc1-slides-08-aplikasi-integral-q16
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 16
question_label: '4'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q16.py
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
- calc1-slides-08-aplikasi-integral-q17
- calc1-aplikasi-integral-q06
- calc1-aplikasi-integral-q05
- calc1-aplikasi-integral-q04
---

## Problem

Carilah luas daerah di antara $y = -x + 2$ dan $y = x^2$.

## Hint

Set the two expressions equal to find the intersection x-values, then integrate the line minus the parabola.

## Solution

The curves meet where

$$x^2 = -x + 2 \quad\Longleftrightarrow\quad x^2 + x - 2 = (x + 2)(x - 1) = 0,$$

so $x = -2$ and $x = 1$. Between them the line is above the parabola, for instance at $x = 0$ where $-x + 2 = 2$ and $x^2 = 0$. Thus

$$A = \int_{-2}^{1}\left(-x + 2 - x^2\right)dx = \left[-\frac{x^2}{2} + 2x - \frac{x^3}{3}\right]_{-2}^{1}.$$

At $x = 1$ the bracket is $-\frac{1}{2} + 2 - \frac{1}{3} = \frac{7}{6}$, and at $x = -2$ it is $-2 - 4 + \frac{8}{3} = -\frac{10}{3}$. The area is

$$A = \frac{7}{6} + \frac{10}{3} = \frac{27}{6} = \boxed{\frac{9}{2}}.$$
