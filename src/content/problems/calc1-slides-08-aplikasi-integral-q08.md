---
id: "calc1-slides-08-aplikasi-integral-q08"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Contoh Volume Benda Pejal Lain"
paper_slug: "calc1-slides-08-aplikasi-integral"
question_number: 8
question_label: "Contoh"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-08-aplikasi-integral-q08.py"
source_files:
  - "calc_01/slides/08_aplikasi_integral.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the slide deck. The slide's solution is a raster image that the text layer does not contain, so the solution here was re-derived and checked with SymPy."
  - "The slide prints no academic year or term, so both fields are Unknown."
---

## Problem

Misalkan alas sebuah benda berupa daerah rata pada kuadran pertama yang dibatasi oleh $y = 1 - \frac{x^2}{4}$, sumbu-x, sumbu-y. Misalkan penampang yang tegak lurus pada sumbu-x berbentuk bujur sangkar. Tentukan volume benda ini.

## Hint

The base runs from $x = 0$ to $x = 2$. A square cross section perpendicular to the x-axis has side equal to the height of the base, so its area is the square of $1 - x^2/4$.

## Solution

The base curve meets the x-axis at $x = 2$, so the solid lies over $0 \le x \le 2$. At position $x$ the cross section is a square of side $s(x) = 1 - x^2/4$ and area $s(x)^2$. Hence

$$V = \int_{0}^{2}\left(1 - \frac{x^2}{4}\right)^2 dx = \int_{0}^{2}\left(1 - \frac{x^2}{2} + \frac{x^4}{16}\right)dx = \left[x - \frac{x^3}{6} + \frac{x^5}{80}\right]_{0}^{2}.$$

At $x = 2$ the bracket equals $2 - \frac{8}{6} + \frac{32}{80} = 2 - \frac{4}{3} + \frac{2}{5} = \frac{16}{15}$. The volume is $\boxed{\frac{16}{15}}$ cubic units.
