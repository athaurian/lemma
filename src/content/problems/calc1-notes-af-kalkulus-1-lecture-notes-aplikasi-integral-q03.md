---
id: "calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q03"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "other"
assessment_title: "Notes Calculus 1 - Aplikasi Integral"
paper_slug: "calc1-notes-af-kalkulus-1-aplikasi-integral"
question_number: 3
question_label: "Example"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q03.py"
source_files:
  - "calc_01/refs/af_kalkulus_1_lecture_notes_aplikasi_integral.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The title page prints \"Semester Ganjil 2026/2027\", so academic_year is 2026/2027 and term is Odd."
  - "The axis word is printed in a small font and OCRs as both x-axis and z-axis. The washer integral with respect to x in the slide solution confirms that the rotation is about the x-axis."
---

## Problem

Find the volume of the solid obtained by rotating the region bounded by two parabolas

$$y = x^2 + 1, \qquad y = 3 - x^2$$

about the $x$-axis.

## Hint

The parabolas meet where $x^2 + 1 = 3 - x^2$. Slices perpendicular to the $x$-axis are washers with outer radius $3 - x^2$ and inner radius $x^2 + 1$.

## Solution

The parabolas intersect when

$$x^2 + 1 = 3 - x^2 \iff 2x^2 = 2 \iff x = \pm 1.$$

On $[-1, 1]$ the upper curve is $3 - x^2$ and the lower curve is $x^2 + 1$. Rotating about the $x$-axis produces washers, so

$$V = \pi \int_{-1}^{1} \left[\left(3 - x^2\right)^2 - \left(x^2 + 1\right)^2\right]\,dx.$$

The integrand simplifies to

$$\left(9 - 6x^2 + x^4\right) - \left(x^4 + 2x^2 + 1\right) = 8 - 8x^2.$$

$$V = \pi \int_{-1}^{1} \left(8 - 8x^2\right)\,dx = 8\pi \left[x - \frac{x^3}{3}\right]_{-1}^{1} = 8\pi \cdot \frac{4}{3} = \boxed{\frac{32\pi}{3}}.$$
