---
id: "calc1-slides-08-aplikasi-integral-q09"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Contoh Metode Kulit Silinder"
paper_slug: "calc1-slides-08-aplikasi-integral"
question_number: 9
question_label: "Contoh"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-08-aplikasi-integral-q09.py"
source_files:
  - "calc_01/slides/08_aplikasi_integral.pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The radical in y = 1/sqrt(x) is drawn as a vector rule in the slide, which is why the text layer omits it. Its extent was measured from the page geometry and covers only the x under the fraction bar."
  - "Worked example from the slide deck. The slide's solution is a raster image that the text layer does not contain, so the solution here was re-derived and checked with SymPy."
  - "The slide prints no academic year or term, so both fields are Unknown."
---

## Problem

Daerah yang dibatasi oleh $y = \frac{1}{\sqrt{x}}$, sumbu-x, $x = 1$, dan $x = 4$ diputar mengelilingi sumbu-y. Carilah volume benda putar yang terbentuk.

## Hint

Use cylindrical shells. A shell at radius $x$ has height $1/\sqrt{x}$ and thickness $dx$.

## Solution

The region lies under $y = x^{-1/2}$ for $1 \le x \le 4$. Rotating about the y-axis, the shell at radius $x$ has height $x^{-1/2}$, so

$$V = 2\pi\int_{1}^{4}x\cdot x^{-1/2}\,dx = 2\pi\int_{1}^{4}x^{1/2}\,dx = 2\pi\left[\frac{2}{3}x^{3/2}\right]_{1}^{4}.$$

Since $4^{3/2} = 8$,

$$V = 2\pi\cdot\frac{2}{3}(8 - 1) = \frac{28\pi}{3}.$$

The volume is $\boxed{\frac{28\pi}{3}} \approx 29.32$ cubic units.
