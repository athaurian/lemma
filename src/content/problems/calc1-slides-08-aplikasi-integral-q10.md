---
id: "calc1-slides-08-aplikasi-integral-q10"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Contoh 1 Panjang Busur"
paper_slug: "calc1-slides-08-aplikasi-integral"
question_number: 10
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-08-aplikasi-integral-q10.py"
source_files:
  - "calc_01/slides/08_aplikasi_integral.pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the slide deck. The slide's solution is a raster image that the text layer does not contain, so the solution here was re-derived and checked with SymPy."
  - "The circle radius a is symbolic, so the answer is expressed in terms of a. The verification script checks a range of numeric values of a."
  - "The slide prints no academic year or term, so both fields are Unknown."
---

## Problem

Tentukan keliling lingkaran $x^2 + y^2 = a^2$.

## Hint

Parametrize the circle as $x = a\cos t$, $y = a\sin t$ with $0 \le t \le 2\pi$ and integrate the speed.

## Solution

Write the circle in parametric form,

$$x = a\cos t, \qquad y = a\sin t, \qquad 0 \le t \le 2\pi.$$

The derivatives are $\frac{dx}{dt} = -a\sin t$ and $\frac{dy}{dt} = a\cos t$. The arc length is

$$L = \int_{0}^{2\pi}\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}dt = \int_{0}^{2\pi}\sqrt{a^2\sin^2 t + a^2\cos^2 t}\,dt = \int_{0}^{2\pi}a\,dt = \boxed{2\pi a}.$$

The circumference is $2\pi a$, as expected.
