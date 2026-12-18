---
id: "calc1-slides-06-q05"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 5
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q05.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int x^2\sin x\,dx$$

## Hint

Apply integration by parts twice. The first application with $u = x^2$ and $dv = \sin x\,dx$ lowers the power of $x$ from $2$ to $1$.

## Solution

Let $u = x^2$ and $dv = \sin x\,dx$. Then $du = 2x\,dx$ and $v = -\cos x$, so

$$\int x^2\sin x\,dx = -x^2\cos x + 2\int x\cos x\,dx.$$

The remaining integral was done in the previous example, $\int x\cos x\,dx = x\sin x + \cos x + C$, so

$$\int x^2\sin x\,dx = -x^2\cos x + 2\left(x\sin x + \cos x\right) + K = \boxed{-x^2\cos x + 2x\sin x + 2\cos x + K}.$$
