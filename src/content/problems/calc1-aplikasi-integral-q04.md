---
id: calc1-aplikasi-integral-q04
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-aplikasi-integral
question_number: 4
question_label: '4'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q04.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 15)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 15, of slide page 15 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q18
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q18
- calc1-slides-08-aplikasi-integral-q17
- calc1-slides-08-aplikasi-integral-q16
- calc1-aplikasi-integral-q06
- calc1-aplikasi-integral-q05
---

## Problem

4. Carilah luas daerah di antara $y = -x + 2$ dan $y = x^2$.

## Hint

Find the two intersection points, then integrate the difference of the functions with the upper curve first.

## Solution

Set the two expressions equal,

$$x^2 = -x + 2 \quad\Longleftrightarrow\quad x^2 + x - 2 = (x + 2)(x - 1) = 0,$$

with intersections at $x = -2$ and $x = 1$. On this interval the line lies above the parabola, for example at $x = 0$ the line is $2$ and the parabola is $0$. The area is

$$A = \int_{-2}^{1}\left[(-x + 2) - x^2\right]dx = \left[-\frac{x^2}{2} + 2x - \frac{x^3}{3}\right]_{-2}^{1}.$$

At the upper endpoint, $-\frac{1}{2} + 2 - \frac{1}{3} = \frac{7}{6}$. At the lower endpoint, $-2 - 4 + \frac{8}{3} = -\frac{10}{3}$. Subtracting,

$$A = \frac{7}{6} + \frac{10}{3} = \frac{7 + 20}{6} = \frac{9}{2}.$$

The area is $\boxed{\frac{9}{2}}$ square units.
