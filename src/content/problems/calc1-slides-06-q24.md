---
id: "calc1-slides-06-q24"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 24
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q24.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 41)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide's final answer ln(sqrt(9+x^2)+x)+K is the antiderivative of 1/sqrt(9+x^2), not of 1/(9+x^2). The correct answer is (1/3) arctan(x/3)+C."
---

## Problem

Carilah

$$\int \frac{dx}{9+x^2}$$

## Hint

This is the standard arctangent form $\displaystyle\int\frac{du}{a^2+u^2} = \frac{1}{a}\tan^{-1}\frac{u}{a}+C$ with $a = 3$.

## Solution

Substitute $x = 3\tan t$ with $-\dfrac{\pi}{2} < t < \dfrac{\pi}{2}$. Then $dx = 3\sec^2 t\,dt$ and $9+x^2 = 9\sec^2 t$, so

$$\int\frac{dx}{9+x^2} = \int\frac{3\sec^2 t}{9\sec^2 t}\,dt = \frac{1}{3}\int dt = \frac{t}{3}+C.$$

Since $t = \tan^{-1}\dfrac{x}{3}$,

$$\int\frac{dx}{9+x^2} = \boxed{\frac{1}{3}\tan^{-1}\frac{x}{3}+C}.$$

[Verification Note: the slide writes $\ln\left(\sqrt{9+x^2}+x\right)+K$, which differentiates to $\dfrac{1}{\sqrt{9+x^2}}$. Its substitution $9+x^2 = 3\sec t$ is only valid for $\sqrt{9+x^2}$.]
