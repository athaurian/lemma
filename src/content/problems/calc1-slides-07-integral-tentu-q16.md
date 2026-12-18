---
id: "calc1-slides-07-integral-tentu-q16"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 07 Integral Tentu"
paper_slug: "calc1-slides-07-integral-tentu"
question_number: 16
question_label: "Contoh Soal"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-07-integral-tentu-q16.py"
source_files:
  - "calc_01/slides/07_integral_tentu.pdf (p. 47)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide's solution substitutes u = x^2, which does not match the printed function f(x) = x sin^2 x, and states u = pi when x = pi. This entry integrates the printed function directly."
---

## Problem

Carilah nilai rata-rata fungsi yang didefinisikan oleh $f(x) = x\sin^2 x$ pada interval $[0, \pi]$.

## Hint

The average value on $[a,b]$ is $\frac{1}{b-a}\int_a^b f(x)\,dx$. Use $\sin^2 x = \frac{1-\cos 2x}{2}$ and integrate $x\cos 2x$ by parts.

## Solution

The average value is

$$\frac{1}{\pi}\int_0^{\pi} x \sin^2 x\,dx.$$

With $\sin^2 x = \frac{1-\cos 2x}{2}$,

$$\int x \sin^2 x\,dx = \frac{1}{2}\int x\,dx - \frac{1}{2}\int x\cos 2x\,dx = \frac{x^2}{4} - \frac{1}{2}\left(\frac{x\sin 2x}{2} + \frac{\cos 2x}{4}\right),$$

using integration by parts for $\int x\cos 2x\,dx$. So an antiderivative is

$$G(x) = \frac{x^2}{4} - \frac{x\sin 2x}{4} - \frac{\cos 2x}{8}.$$

Evaluating between $0$ and $\pi$,

$$G(\pi) - G(0) = \left(\frac{\pi^2}{4} - 0 - \frac{1}{8}\right) - \left(0 - 0 - \frac{1}{8}\right) = \frac{\pi^2}{4}.$$

The average value is $\frac{1}{\pi}\cdot\frac{\pi^2}{4} = \boxed{\frac{\pi}{4}}$.
