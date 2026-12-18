---
id: "calc1-slides-06-q11"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 11
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q11.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(n genap) Carilah

$$\int \cos^4 x\,dx$$

## Hint

Square the half-angle identity $\cos^2 x = \dfrac{1+\cos 2x}{2}$ and then apply it once more to the $\cos^2 2x$ term.

## Solution

$$\int \cos^4 x\,dx = \int \left(\frac{1+\cos 2x}{2}\right)^2 dx = \frac{1}{4}\int \left(1+2\cos 2x+\cos^2 2x\right)dx.$$

With $\cos^2 2x = \dfrac{1+\cos 4x}{2}$,

$$\frac{1}{4}\int dx + \frac{1}{4}\int (\cos 2x)(2)\,dx + \frac{1}{8}\int 1+\cos 4x\,dx.$$

Combining the constant terms yields $\dfrac{3}{8}\int dx$, and

$$\int \cos^4 x\,dx = \boxed{\frac{3}{8}x + \frac{1}{4}\sin 2x + \frac{1}{32}\sin 4x + C}.$$
