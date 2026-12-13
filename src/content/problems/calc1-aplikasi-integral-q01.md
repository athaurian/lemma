---
id: calc1-aplikasi-integral-q01
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Latihan Luas Daerah
paper_slug: calc1-aplikasi-integral
question_number: 1
question_label: '1'
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-aplikasi-integral-q01.py
source_files:
- calc_01/assignments/aplikasi_integral_latihan.docx (Hal 15)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The docx contains only screenshots, labeled Hal 15, of slide page 15 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive.
- No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: calc1-slides-08-aplikasi-integral-q13
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q13
---

## Problem

1. Carilah luas daerah yang dibatasi oleh $y = x^3 - x + 2$, ruas sumbu-x antara $x = -1$ dan $x = 2$.

## Hint

The curve stays above the x-axis on the whole interval, so the area is a single definite integral of the function itself.

## Solution

On $[-1, 2]$ the cubic has its minimum at $x = 1/\sqrt{3}$, where $y = 2 - 2\sqrt{3}/9 > 0$. The curve stays above the x-axis on the whole interval, and the area is

$$A = \int_{-1}^{2} \left(x^3 - x + 2\right)\,dx = \left[\frac{x^4}{4} - \frac{x^2}{2} + 2x\right]_{-1}^{2}.$$

Evaluating at the endpoints,

$$\left(4 - 2 + 4\right) - \left(\frac{1}{4} - \frac{1}{2} - 2\right) = 6 + \frac{9}{4} = \frac{33}{4}.$$

The area is $\boxed{\frac{33}{4}}$ square units.
