---
id: "calc1-slides-08-aplikasi-integral-q20"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Volume Benda Putar"
paper_slug: "calc1-slides-08-aplikasi-integral"
question_number: 20
question_label: "2"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-08-aplikasi-integral-q20.py"
source_files:
  - "calc_01/slides/08_aplikasi_integral.pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Exercise from the Latihan slide. No answer key is printed, so the answer was computed and checked with SymPy."
  - "One arch of y = sin x is used, so x runs over [0, pi]."
  - "The slide prints no academic year or term, so both fields are Unknown."
---

## Problem

Alas sebuah benda berupa daerah di antara sebuah busur $y = \sin x$ dan sumbu-x. Tiap penampang yang tegak lurus pada sumbu-x berupa sebuah segitiga sama sisi yang berdiri pada alas ini. Carilah volume benda pejal tersebut.

## Hint

One arch of the sine curve gives $x \in [0, \pi]$. An equilateral triangle of side $s$ has area $\frac{\sqrt{3}}{4}s^2$, with $s = \sin x$.

## Solution

The arch runs from $x = 0$ to $x = \pi$. At position $x$ the base of the cross section is the vertical chord of the region, of length $s = \sin x$. An equilateral triangle of side $s$ has area $\frac{\sqrt{3}}{4}s^2$, so

$$V = \int_{0}^{\pi}\frac{\sqrt{3}}{4}\sin^2 x\,dx = \frac{\sqrt{3}}{4}\int_{0}^{\pi}\sin^2 x\,dx.$$

With $\sin^2 x = \frac{1 - \cos 2x}{2}$,

$$\int_{0}^{\pi}\sin^2 x\,dx = \frac{\pi}{2}, \qquad V = \frac{\sqrt{3}}{4}\cdot\frac{\pi}{2} = \frac{\pi\sqrt{3}}{8}.$$

The volume is $\boxed{\frac{\pi\sqrt{3}}{8}} \approx 0.68$ cubic units.
