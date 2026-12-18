---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q06
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: notes
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 6
question_label: Contoh 3 (p. 8)
points: null
language: id
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q06.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 8)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0431-q152
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q152
---

## Problem

$$\int \frac{1}{x^2-6x+13}\,dx$$

## Hint

Complete the square, $x^2-6x+13 = (x-3)^2+4$, then use the arctangent formula.

## Solution

Complete the square in the denominator:

$$x^2-6x+13 = (x-3)^2 + 4.$$

With $u = x-3$ and $a = 2$, use $\displaystyle\int\frac{du}{u^2+a^2} = \frac{1}{a}\arctan\frac{u}{a} + C$:

$$\int \frac{dx}{x^2-6x+13} = \int \frac{du}{u^2+2^2} = \boxed{\frac{1}{2}\arctan\left(\frac{x-3}{2}\right) + C}.$$

Indeed, $\dfrac{d}{dx}\left[\dfrac{1}{2}\arctan\left(\dfrac{x-3}{2}\right)\right] = \dfrac{1}{2}\cdot\dfrac{1/2}{1+\left(\frac{x-3}{2}\right)^2} = \dfrac{1}{(x-3)^2+4}$, which is the integrand.
