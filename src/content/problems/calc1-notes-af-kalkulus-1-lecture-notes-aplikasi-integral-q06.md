---
id: "calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q06"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - Aplikasi Integral"
paper_slug: "calc1-notes-af-kalkulus-1-aplikasi-integral"
question_number: 6
question_label: "Example"
points: null
language: "en"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q06.py"
source_files:
  - "calc_01/refs/af_kalkulus_1_lecture_notes_aplikasi_integral.pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The title page prints \"Semester Ganjil 2026/2027\", so academic_year is 2026/2027 and term is Odd."
  - "The curve was read from OCR as y = 3x^2 - x^3, corroborated by the handwritten factor x^2(3 - x) on the slide."
---

## Problem

Find the volume of the solid obtained by rotating about the $y$-axis the region bounded by the curve

$$y = 3x^2 - x^3$$

and the line $y = 0$.

## Hint

The curve meets the $x$-axis at $x = 0$ and $x = 3$. Cylindrical shells with radius $x$ and height $3x^2 - x^3$ fit the rotation about the $y$-axis.

## Solution

Factor the curve as

$$y = x^2(3 - x),$$

so it meets $y = 0$ at $x = 0$ and $x = 3$ and is nonnegative on $[0, 3]$.

A vertical slice at $x$ generates a shell of radius $x$ and height $3x^2 - x^3$ when revolved about the $y$-axis. The volume is

$$V = 2\pi \int_{0}^{3} x\left(3x^2 - x^3\right)\,dx = 2\pi \int_{0}^{3} \left(3x^3 - x^4\right)\,dx.$$

An antiderivative is

$$2\pi \left[\frac{3x^4}{4} - \frac{x^5}{5}\right].$$

At $x = 3$ the bracket equals

$$\frac{3 \cdot 81}{4} - \frac{243}{5} = \frac{243}{4} - \frac{243}{5} = \frac{243}{20},$$

and at $x = 0$ it is zero. So

$$V = 2\pi \cdot \frac{243}{20} = \boxed{\frac{243\pi}{10}}.$$
