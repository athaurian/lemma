---
id: calc1-aplikasi-integral-q03
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-aplikasi-integral
question_number: 3
question_label: '3'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q03.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 15)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 15, of slide page 15 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q15
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q15
- calc1-slides-08-aplikasi-integral-q14
- calc1-aplikasi-integral-q02
---

## Problem

3. Carilah luas daerah yang dibatasi oleh $y = x^3 - x^2 - 6x$ dan ruas sumbu-x.

## Hint

Factor the cubic, then integrate over each interval between consecutive roots, keeping every contribution positive.

## Solution

Factor the function,

$$y = x^3 - x^2 - 6x = x(x - 3)(x + 2),$$

with roots $x = -2$, $x = 0$, and $x = 3$. The sign of $y$ alternates at each simple root, and test points $y(-1) = 4 > 0$, $y(1) = -6 < 0$ fix the signs on $(-2, 0)$ and $(0, 3)$.

The antiderivative is

$$F(x) = \frac{x^4}{4} - \frac{x^3}{3} - 3x^2.$$

On $(-2, 0)$,

$$A_1 = F(0) - F(-2) = 0 - \left(4 + \frac{8}{3} - 12\right) = \frac{16}{3}.$$

On $(0, 3)$,

$$A_2 = F(0) - F(3) = 0 - \left(\frac{81}{4} - 9 - 27\right) = \frac{63}{4}.$$

The total area is

$$A_1 + A_2 = \frac{16}{3} + \frac{63}{4} = \frac{64 + 189}{12} = \frac{253}{12}.$$

The area is $\boxed{\frac{253}{12}}$ square units.
