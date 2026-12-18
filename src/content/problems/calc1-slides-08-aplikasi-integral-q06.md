---
id: "calc1-slides-08-aplikasi-integral-q06"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Contoh Luas Metode Cakram"
paper_slug: "calc1-slides-08-aplikasi-integral"
question_number: 6
question_label: "Contoh"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-08-aplikasi-integral-q06.py"
source_files:
  - "calc_01/slides/08_aplikasi_integral.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the slide deck. The slide's solution is a raster image that the text layer does not contain, so the solution here was re-derived and checked with SymPy."
  - "The slide prints no academic year or term, so both fields are Unknown."
---

## Problem

Carilah volume benda-pejal putar yang diperoleh dari pemutaran daerah yang dibatasi oleh $y = x^3$, sumbu-y dan garis $y = 3$ mengelilingi sumbu-y.

## Hint

Slice horizontally. Each slice is a disk whose radius is the x-value of the curve at that height.

## Solution

The region lies between $x = 0$ and $x = y^{1/3}$, for $0 \le y \le 3$. A horizontal slice at height $y$ is a disk of radius $x = y^{1/3}$, so

$$V = \pi\int_{0}^{3}\left(y^{1/3}\right)^2 dy = \pi\int_{0}^{3}y^{2/3}\,dy = \pi\left[\frac{3}{5}y^{5/3}\right]_{0}^{3} = \frac{3\pi}{5}\cdot 3^{5/3}.$$

Since $\frac{3}{5}\cdot 3^{5/3} = \frac{3^{8/3}}{5}$, the volume is $\boxed{\frac{3^{8/3}\pi}{5}} \approx 11.76$ cubic units.
