---
id: "calc1-worksheet-10-q03"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 10: Teknik Integrasi (2)"
paper_slug: "calc1-worksheet-10"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
choices: []
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-10-q03.py"
rubric_typo_suspected: false
source_files:
  - "calc_01/worksheets/worksheet_10.pdf (p. 4-5)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "All three formulas are raster equation images with no text layer. They were reconstructed glyph by glyph from the embedded bitmaps."
  - "3c numerator read as 16x^2 from two adjacent full-height glyphs 1 and 6. The digit 6 also appears in the denominator factor (x-6) and both occurrences are pixel-consistent."
---

## Problem

3. Tentukan hasil dari integral tak tentu berikut ini dengan dekomposisi pecahan parsial (*partial fractions decomposition*).

a. $\int \dfrac{x+1}{(x+3)(x-2)}\,dx$

b. $\int \dfrac{4x-2}{x^2-x}\,dx$

c. $\int \dfrac{16x^2}{(x-6)(x+2)}\,dx$

## Hint

Write each integrand as a sum of simple fractions with unknown numerators, clear the denominators, and match coefficients (or substitute the roots of the denominator). Integrate each resulting term as a logarithm. For (c) divide first, because numerator and denominator have the same degree.

## Solution

**a.** Set

$$\frac{x+1}{(x+3)(x-2)} = \frac{A}{x+3} + \frac{B}{x-2}, \qquad x+1 = A(x-2) + B(x+3).$$

At $x = 2$: $3 = 5B$, giving $B = \frac{3}{5}$. At $x = -3$: $-2 = -5A$, giving $A = \frac{2}{5}$.

$$\int \frac{x+1}{(x+3)(x-2)}\,dx = \boxed{\frac{2}{5}\ln|x+3| + \frac{3}{5}\ln|x-2| + C}.$$

**b.** Since $x^2-x = x(x-1)$,

$$\frac{4x-2}{x(x-1)} = \frac{A}{x} + \frac{B}{x-1}, \qquad 4x-2 = A(x-1) + Bx.$$

At $x = 0$: $-2 = -A$, giving $A = 2$. At $x = 1$: $2 = B$.

$$\int \frac{4x-2}{x^2-x}\,dx = \boxed{2\ln|x| + 2\ln|x-1| + C}.$$

**c.** The numerator and denominator both have degree 2, so divide first:

$$\frac{16x^2}{x^2-4x-12} = 16 + \frac{64x+192}{(x-6)(x+2)}.$$

For the remainder,

$$\frac{64x+192}{(x-6)(x+2)} = \frac{A}{x-6} + \frac{B}{x+2}.$$

At $x = 6$: $64\cdot 6+192 = 576 = 8A$, giving $A = 72$. At $x = -2$: $64(-2)+192 = 64 = -8B$, giving $B = -8$.

$$\int \frac{16x^2}{(x-6)(x+2)}\,dx = \boxed{16x + 72\ln|x-6| - 8\ln|x+2| + C}.$$
