---
id: "calc1-slides-06-q04"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 4
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q04.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The display equation after 'Rumus integral parsial memberikan' is a vector graphic in the PDF and is absent from the text layer. The solution below reconstructs it."
---

## Problem

Carilah

$$\int x\cos x\,dx$$

## Hint

Use integration by parts with $u = x$ and $dv = \cos x\,dx$. Choosing $u = \cos x$ instead makes the new integral harder, which is the point of the slide.

## Solution

Integration by parts: $\displaystyle\int u\,dv = uv - \int v\,du$.

Take $u = x$ and $dv = \cos x\,dx$. Then $du = dx$ and $v = \sin x$, so

$$\int x\cos x\,dx = x\sin x - \int \sin x\,dx = \boxed{x\sin x + \cos x + C}.$$

The opposite choice $u = \cos x$, $dv = x\,dx$ has $v = \dfrac{x^2}{2}$ and leads to

$$\int x\cos x\,dx = \frac{x^2}{2}\cos x + \int \frac{x^2}{2}\sin x\,dx,$$

whose new integral is more complicated than the original one. The choice of $u$ and $dv$ matters.
