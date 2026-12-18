---
id: "calc1-slides-06-q03"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 3
question_label: "Contoh"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q03.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Misal $\displaystyle\int \sin x\cos x\,dx$ akan diselesaikan dengan substitusi sederhana, namun dengan permisalan substitusi yang berbeda.

## Hint

Both $u = \cos x$ and $u = \sin x$ work. The two answers look different but differ only by a constant, so they describe the same family of antiderivatives.

## Solution

**First substitution.** Let $u = \cos x$. Then $du = -\sin x\,dx$ and

$$\int \sin x\cos x\,dx = -\int \cos x\,(-\sin x)\,dx = -\frac{1}{2}\cos^2 x + C.$$

**Second substitution.** Let $u = \sin x$. Then $du = \cos x\,dx$ and

$$\int \sin x\cos x\,dx = \int \sin x\cos x\,dx = \frac{1}{2}\sin^2 x + C.$$

**Why the answers agree.** Using $\sin^2 x = 1 - \cos^2 x$,

$$\frac{1}{2}\sin^2 x + C = \frac{1}{2}\left(1-\cos^2 x\right) + C = -\frac{1}{2}\cos^2 x + \frac{1}{2} + C.$$

The two antiderivatives differ only by the constant $\tfrac12$, which is absorbed into $C$.
