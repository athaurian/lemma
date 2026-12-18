---
id: "calc1-ti-04-q02"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 4 Kalkulus 1"
paper_slug: "calc1-ti-04"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-ti-04-q02.py"
source_files:
  - "calc_01/assignments/ti_04.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluasi integral berikut:

$$\int_1^3 \frac{(x^2+1)\sin\left(x^3+3x\right)}{x^3+3x}\,dx$$

## Hint

The derivative of $x^3+3x$ is $3(x^2+1)$, so substitute $u = x^3+3x$.

## Solution

Let $u = x^3+3x$. Then $du = 3(x^2+1)\,dx$, so $(x^2+1)\,dx = \dfrac{du}{3}$, and

$$x = 1 \implies u = 4, \qquad x = 3 \implies u = 36.$$

The integral becomes

$$\int_1^3 \frac{(x^2+1)\sin\left(x^3+3x\right)}{x^3+3x}\,dx = \frac13\int_4^{36} \frac{\sin u}{u}\,du.$$

The antiderivative of $\dfrac{\sin u}{u}$ is not elementary. It is the sine integral

$$\operatorname{Si}(t) = \int_0^t \frac{\sin u}{u}\,du.$$

So the exact value is

$$\boxed{\frac13\bigl(\operatorname{Si}(36) - \operatorname{Si}(4)\bigr)} \approx -0.0610.$$
