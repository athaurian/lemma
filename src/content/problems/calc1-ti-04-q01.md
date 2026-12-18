---
id: "calc1-ti-04-q01"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 4 Kalkulus 1"
paper_slug: "calc1-ti-04"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-ti-04-q01.py"
source_files:
  - "calc_01/assignments/ti_04.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluasi integral berikut:

$$\int_1^e \frac{\ln x}{x\left(1+(\ln x)^2\right)}\,dx$$

## Hint

Substitute $u = \ln x$, so that $du = \dfrac{dx}{x}$ and the bounds become $u = 0$ to $u = 1$.

## Solution

Let $u = \ln x$. Then $du = \dfrac{dx}{x}$, and

$$x = 1 \implies u = 0, \qquad x = e \implies u = 1.$$

The integral becomes

$$\int_1^e \frac{\ln x}{x\left(1+(\ln x)^2\right)}\,dx = \int_0^1 \frac{u}{1+u^2}\,du.$$

Since $\dfrac{d}{du}\ln(1+u^2) = \dfrac{2u}{1+u^2}$,

$$\int_0^1 \frac{u}{1+u^2}\,du = \frac12\Bigl[\ln(1+u^2)\Bigr]_0^1 = \frac12(\ln 2 - \ln 1) = \frac{\ln 2}{2}.$$

The result is $\boxed{\dfrac{\ln 2}{2}} \approx 0.3466$.
