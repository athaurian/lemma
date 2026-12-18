---
id: "calc1-slides-06-q06"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 6
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q06.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int e^x\sin x\,dx$$

## Hint

Apply integration by parts twice. After the second application the original integral reappears on the right-hand side. Move it to the left and solve for it algebraically.

## Solution

First application with $u = e^x$ and $dv = \sin x\,dx$. Then $du = e^x\,dx$ and $v = -\cos x$, so

$$\int e^x\sin x\,dx = -e^x\cos x + \int e^x\cos x\,dx.$$

Second application on the new integral with $u = e^x$ and $dv = \cos x\,dx$. Then $du = e^x\,dx$ and $v = \sin x$, so

$$\int e^x\cos x\,dx = e^x\sin x - \int e^x\sin x\,dx.$$

Substituting this into the first result,

$$\int e^x\sin x\,dx = -e^x\cos x + e^x\sin x - \int e^x\sin x\,dx.$$

Moving the last term to the left-hand side,

$$2\int e^x\sin x\,dx = -e^x\cos x + e^x\sin x,$$

and

$$\int e^x\sin x\,dx = \boxed{\frac{1}{2}e^x\left(\sin x - \cos x\right) + K}.$$
