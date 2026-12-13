---
id: calc1-slides-08-aplikasi-integral-q18
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 18
question_label: '6'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q18.py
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
- calc1-slides-08-aplikasi-integral-q17
- calc1-slides-08-aplikasi-integral-q16
- calc1-aplikasi-integral-q06
- calc1-aplikasi-integral-q05
- calc1-aplikasi-integral-q04
---

## Problem

Carilah luas daerah di antara $y = x - 1$ dan $x = 3 - y^2$.

## Hint

The second curve is a parabola opening to the left, so horizontal slices are convenient. Write both boundaries as $x$ in terms of $y$ and find the intersection heights.

## Solution

Write the line as $x = y + 1$ and the parabola as $x = 3 - y^2$. They meet where

$$y + 1 = 3 - y^2 \quad\Longleftrightarrow\quad y^2 + y - 2 = (y + 2)(y - 1) = 0,$$

so $y = -2$ and $y = 1$. The parabola is the right boundary between these heights, for example at $y = 0$ where $3 - y^2 = 3$ and $y + 1 = 1$. Hence

$$A = \int_{-2}^{1}\left(3 - y^2 - y - 1\right)dy = \int_{-2}^{1}\left(2 - y - y^2\right)dy = \left[2y - \frac{y^2}{2} - \frac{y^3}{3}\right]_{-2}^{1}.$$

At $y = 1$ the bracket is $2 - \frac{1}{2} - \frac{1}{3} = \frac{7}{6}$, and at $y = -2$ it is $-4 - 2 + \frac{8}{3} = -\frac{10}{3}$. The area is

$$A = \frac{7}{6} + \frac{10}{3} = \frac{27}{6} = \boxed{\frac{9}{2}}.$$
