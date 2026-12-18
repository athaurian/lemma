---
id: "calc1-slides-06-q10"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 10
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q10.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(n genap) Carilah

$$\int \sin^2 x\,dx$$

## Hint

For an even power, use the half-angle identity $\sin^2 x = \dfrac{1-\cos 2x}{2}$.

## Solution

$$\int \sin^2 x\,dx = \int \frac{1-\cos 2x}{2}\,dx = \frac{1}{2}\int dx - \frac{1}{4}\int (\cos 2x)(2\,dx).$$

Both integrals are elementary,

$$\boxed{\frac{1}{2}x - \frac{1}{4}\sin 2x + C}.$$
