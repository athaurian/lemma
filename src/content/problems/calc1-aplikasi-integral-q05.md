---
id: calc1-aplikasi-integral-q05
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-aplikasi-integral
question_number: 5
question_label: '5'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q05.py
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
- calc1-aplikasi-integral-q04
---

## Problem

5. Carilah luas daerah di antara $y = x + 4$ dan $y = x^2 - 2$.

## Hint

Solve $x + 4 = x^2 - 2$ for the intersection points, then integrate the difference with the line as the upper function.

## Solution

Set the two expressions equal,

$$x + 4 = x^2 - 2 \quad\Longleftrightarrow\quad x^2 - x - 6 = (x - 3)(x + 2) = 0,$$

with intersections at $x = -2$ and $x = 3$. The line lies above the parabola between them, for example at $x = 0$ the line is $4$ and the parabola is $-2$. The area is

$$A = \int_{-2}^{3}\left[(x + 4) - (x^2 - 2)\right]dx = \int_{-2}^{3}\left(6 + x - x^2\right)dx = \left[6x + \frac{x^2}{2} - \frac{x^3}{3}\right]_{-2}^{3}.$$

At the upper endpoint, $18 + \frac{9}{2} - 9 = \frac{27}{2}$. At the lower endpoint, $-12 + 2 + \frac{8}{3} = -\frac{22}{3}$. Subtracting,

$$A = \frac{27}{2} + \frac{22}{3} = \frac{81 + 44}{6} = \boxed{\frac{125}{6}}.$$

The area is $\frac{125}{6}$ square units.
