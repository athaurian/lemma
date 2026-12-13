---
id: "calc1-aplikasi-integral-q08"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Volume Benda Putar"
paper_slug: "calc1-aplikasi-integral"
question_number: 8
question_label: "2"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-aplikasi-integral-q08.py"
source_files:
  - "calc_01/assignments/aplikasi_integral_latihan.docx (Hal 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The docx contains only screenshots, labeled Hal 26, of slide page 26 of the course deck. The page text was read from the embedded image and cross-checked against the deck in the archive."
  - "No rubric or answer key exists for this practice sheet. The answer was checked with SymPy in the verification script."
  - "The slide prints no academic year or term, so both fields are Unknown."
---

## Problem

2. Alas sebuah benda berupa daerah diantara sebuah busur $y = \sin x$ dan sumbu-x. Tiap penampang yang tegak lurus pada sumbu-x berupa sebuah segitiga sama sisi yang berdiri pada alas ini. Carilah volume benda pejal tersebut.

## Hint

One arch of $y = \sin x$ runs over $[0, \pi]$, and each equilateral triangle has side $s = \sin x$, with area $\frac{\sqrt{3}}{4}s^2$.

## Solution

Take one arch of the sine curve, $0 \le x \le \pi$. At position $x$ the base region has height $s(x) = \sin x$, and this is the side of the equilateral triangular cross-section. Its area is

$$A(x) = \frac{\sqrt{3}}{4}\sin^2 x.$$

The volume is

$$V = \int_{0}^{\pi} \frac{\sqrt{3}}{4}\sin^2 x\,dx = \frac{\sqrt{3}}{4}\cdot\frac{\pi}{2} = \boxed{\frac{\pi\sqrt{3}}{8}},$$

using $\int_0^{\pi}\sin^2 x\,dx = \frac{\pi}{2}$. The volume is $\frac{\pi\sqrt{3}}{8}$ cubic units.
