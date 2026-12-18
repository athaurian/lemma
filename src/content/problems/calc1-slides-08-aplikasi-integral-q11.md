---
id: "calc1-slides-08-aplikasi-integral-q11"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Contoh 2 Panjang Busur"
paper_slug: "calc1-slides-08-aplikasi-integral"
question_number: 11
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-08-aplikasi-integral-q11.py"
source_files:
  - "calc_01/slides/08_aplikasi_integral.pdf (p. 31)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The exponent 3/2 is a stacked fraction in the slide and was read from the span positions plus the short rule between the digits."
  - "Worked example from the slide deck. The slide's solution is partly a raster image, so the solution here was re-derived and checked with SymPy."
  - "The slide prints no academic year or term, so both fields are Unknown."
---

## Problem

Carilah panjang busur kurva $y = x^{3/2}$ mulai dari titik $(1,1)$ ke titik $(4,8)$.

## Hint

Use $L = \int_{a}^{b}\sqrt{1 + (dy/dx)^2}\,dx$ and substitute $u = 1 + \frac{9x}{4}$.

## Solution

Differentiate,

$$\frac{dy}{dx} = \frac{3}{2}x^{1/2}, \qquad 1 + \left(\frac{dy}{dx}\right)^2 = 1 + \frac{9x}{4}.$$

The points $(1,1)$ and $(4,8)$ correspond to $x = 1$ and $x = 4$, so

$$L = \int_{1}^{4}\sqrt{1 + \frac{9x}{4}}\,dx.$$

With $u = 1 + \frac{9x}{4}$ and $du = \frac{9}{4}dx$, the limits become $u = \frac{13}{4}$ and $u = 10$,

$$L = \frac{4}{9}\int_{13/4}^{10}u^{1/2}\,du = \frac{4}{9}\cdot\frac{2}{3}\left[10^{3/2} - \left(\frac{13}{4}\right)^{3/2}\right] = \frac{8}{27}\left(10\sqrt{10} - \frac{13\sqrt{13}}{8}\right).$$

Simplifying,

$$L = \boxed{\frac{80\sqrt{10} - 13\sqrt{13}}{27}} \approx 7.63.$$

The arc length is $\frac{80\sqrt{10} - 13\sqrt{13}}{27}$ units.
