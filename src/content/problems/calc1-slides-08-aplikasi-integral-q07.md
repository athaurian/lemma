---
id: "calc1-slides-08-aplikasi-integral-q07"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Contoh Metode Cincin"
paper_slug: "calc1-slides-08-aplikasi-integral"
question_number: 7
question_label: "Contoh"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-08-aplikasi-integral-q07.py"
source_files:
  - "calc_01/slides/08_aplikasi_integral.pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the slide deck. The slide's solution is a raster image that the text layer does not contain, so the solution here was re-derived and checked with SymPy."
  - "The slide prints no academic year or term, so both fields are Unknown."
---

## Problem

Carilah volume benda pejal yang dibentuk dengan memutar daerah yang dibatasi oleh parabola-parabola $y = x^2$ dan $y^2 = 8x$, mengelilingi sumbu-x.

## Hint

The curves meet where $x^2 = \sqrt{8x}$. Vertical slices perpendicular to the x-axis give washers with outer radius $\sqrt{8x}$ and inner radius $x^2$.

## Solution

From $y = x^2$ and $y^2 = 8x$ we get $x^4 = 8x$, that is $x(x^3 - 8) = 0$, so the curves meet at $x = 0$ and $x = 2$. On this interval $\sqrt{8x} \ge x^2$, for example at $x = 1$ where $\sqrt{8} > 1$. A vertical slice is a washer with outer radius $\sqrt{8x}$ and inner radius $x^2$, hence

$$V = \pi\int_{0}^{2}\left(8x - x^4\right)dx = \pi\left[4x^2 - \frac{x^5}{5}\right]_{0}^{2} = \pi\left(16 - \frac{32}{5}\right) = \boxed{\frac{48\pi}{5}}.$$

The volume is $\frac{48\pi}{5} \approx 30.16$ cubic units.
