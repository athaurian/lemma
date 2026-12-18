---
id: "calc1-slides-06-q23"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 23
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q23.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 40)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int \sqrt{a^2-x^2}\,dx$$

## Hint

Use the trigonometric substitution $x = a\sin t$ with $-\dfrac{\pi}{2} \le t \le \dfrac{\pi}{2}$, so that $\sqrt{a^2-x^2} = a\cos t$.

## Solution

Let $x = a\sin t$ with $-\dfrac{\pi}{2} \le t \le \dfrac{\pi}{2}$. Then $dx = a\cos t\,dt$ and $\sqrt{a^2-x^2} = a\cos t$, so

$$\int\sqrt{a^2-x^2}\,dx = \int a\cos t\cdot a\cos t\,dt = a^2\int\cos^2 t\,dt = \frac{a^2}{2}\int\left(1+\cos 2t\right)dt.$$

Integrating,

$$\frac{a^2}{2}t+\frac{a^2}{2}\sin t\cos t+C.$$

Since $x = a\sin t$, we have $t = \sin^{-1}\dfrac{x}{a}$ and, from a right triangle, $\cos t = \dfrac{\sqrt{a^2-x^2}}{a}$. Substituting,

$$\int\sqrt{a^2-x^2}\,dx = \boxed{\frac{a^2}{2}\sin^{-1}\frac{x}{a}+\frac{x}{2}\sqrt{a^2-x^2}+C}.$$
