---
id: "calc1-slides-08-aplikasi-integral-q12"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Contoh Luas Permukaan Benda Putar"
paper_slug: "calc1-slides-08-aplikasi-integral"
question_number: 12
question_label: "Contoh"
points: null
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-08-aplikasi-integral-q12.py"
source_files:
  - "calc_01/slides/08_aplikasi_integral.pdf (p. 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The radical in y = sqrt(x) is drawn as a vector rule in the slide, which is why the text layer shows only y = x. Its extent was measured from the page geometry and covers the x."
  - "Worked example from the slide deck. The slide's solution is a raster image that the text layer does not contain, so the solution here was re-derived and checked with SymPy."
  - "The slide prints no academic year or term, so both fields are Unknown."
---

## Problem

Carilah luas permukaan putar yang dibentuk dari pemutaran kurva $y = \sqrt{x}$, $0 \le x \le 4$ mengelilingi sumbu-x.

## Hint

Use $S = 2\pi\int y\sqrt{1 + (dy/dx)^2}\,dx$ with $dy/dx = \frac{1}{2\sqrt{x}}$. The product $y\sqrt{1 + (dy/dx)^2}$ simplifies before integrating.

## Solution

Here $f(x) = \sqrt{x}$ and $f'(x) = \frac{1}{2\sqrt{x}}$, so

$$1 + f'(x)^2 = 1 + \frac{1}{4x} = \frac{4x + 1}{4x}.$$

The surface area is

$$S = 2\pi\int_{0}^{4}\sqrt{x}\cdot\frac{\sqrt{4x + 1}}{2\sqrt{x}}\,dx = \pi\int_{0}^{4}\sqrt{4x + 1}\,dx.$$

Substituting $u = 4x + 1$,

$$S = \pi\cdot\frac{1}{4}\cdot\frac{2}{3}\left[(4x + 1)^{3/2}\right]_{0}^{4} = \frac{\pi}{6}\left(17^{3/2} - 1\right) = \frac{\pi\left(17\sqrt{17} - 1\right)}{6}.$$

The surface area is $\boxed{\frac{\pi(17\sqrt{17} - 1)}{6}} \approx 36.18$ square units.
