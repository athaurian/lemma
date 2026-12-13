---
id: calc1-aplikasi-integral-q06
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-aplikasi-integral
question_number: 6
question_label: '6'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q06.py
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
- calc1-aplikasi-integral-q05
- calc1-aplikasi-integral-q04
---

## Problem

6. Carilah luas daerah di antara $y = x - 1$ dan $x = 3 - y^2$.

## Hint

The second curve is given as $x$ in terms of $y$, so slice horizontally: rewrite the line as $x = y + 1$ and integrate in $y$.

## Solution

Rewrite the line as $x = y + 1$. The two boundaries meet where

$$y + 1 = 3 - y^2 \quad\Longleftrightarrow\quad y^2 + y - 2 = (y + 2)(y - 1) = 0,$$

and the region runs from $y = -2$ to $y = 1$. Between these values the parabola $x = 3 - y^2$ is the right boundary, for example at $y = 0$ it is at $x = 3$ while the line is at $x = 1$. The area is

$$A = \int_{-2}^{1}\left[(3 - y^2) - (y + 1)\right]dy = \int_{-2}^{1}\left(2 - y - y^2\right)dy = \left[2y - \frac{y^2}{2} - \frac{y^3}{3}\right]_{-2}^{1}.$$

At the upper endpoint, $2 - \frac{1}{2} - \frac{1}{3} = \frac{7}{6}$. At the lower endpoint, $-4 - 2 + \frac{8}{3} = -\frac{10}{3}$. Subtracting,

$$A = \frac{7}{6} + \frac{10}{3} = \frac{27}{6} = \frac{9}{2}.$$

The area is $\boxed{\frac{9}{2}}$ square units.
