---
id: "calc1-slides-08-aplikasi-integral-q01"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Contoh Luas Daerah di Atas Sumbu-x"
paper_slug: "calc1-slides-08-aplikasi-integral"
question_number: 1
question_label: "Contoh"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-08-aplikasi-integral-q01.py"
source_files:
  - "calc_01/slides/08_aplikasi_integral.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the slide deck. The slide's solution is a raster image that the text layer does not contain, so the solution here was re-derived and checked with SymPy."
  - "The slide prints no academic year or term, so both fields are Unknown."
---

## Problem

Hitung luas area di bawah kurva $f(x) = x^4 - 2x^3 + 2$ di $[-1, 2]$.

## Hint

The quartic stays positive on the interval, so the area equals the plain definite integral of $f$.

## Solution

The critical points of $f$ satisfy $f'(x) = 4x^3 - 6x^2 = 2x^2(2x - 3) = 0$, so $x = 0$ or $x = 3/2$. At these points $f(0) = 2$ and $f(3/2) = 59/16 > 0$, so $f > 0$ on $[-1, 2]$ and the area is

$$A = \int_{-1}^{2}\left(x^4 - 2x^3 + 2\right)dx = \left[\frac{x^5}{5} - \frac{x^4}{2} + 2x\right]_{-1}^{2}.$$

Evaluating at the endpoints,

$$A = \left(\frac{32}{5} - 8 + 4\right) - \left(-\frac{1}{5} - \frac{1}{2} - 2\right) = \frac{12}{5} + \frac{27}{10} = \frac{51}{10}.$$

The area is $\boxed{\frac{51}{10}}$ square units.
