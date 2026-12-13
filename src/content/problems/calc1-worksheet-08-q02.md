---
id: "calc1-worksheet-08-q02"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 8: Integral Tak Tentu & Teknik Integrasi"
paper_slug: "calc1-worksheet-08"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-08-q02.py"
source_files:
  - "calc_01/worksheets/worksheet_08.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. Tentukan hasil dari integral tak tentu berikut.

a. $\int x^5\,dx$

b. $\int 5x\,d(5x)$

c. $\int d(\sin x)$

d. $\int e^{x^2}\,d(x^2)$

## Hint

Read each integral as $\int g(u)\,du$ with a suitable $u$. In (b) take $u = 5x$. In (c) and (d) the differential already names the variable of integration, so the integrand is exactly the differential of a known function.

## Solution

a. Power rule:

$$\int x^5\,dx = \boxed{\frac{x^6}{6} + C}.$$

b. With $u = 5x$:

$$\int 5x\,d(5x) = \int u\,du = \frac{u^2}{2} + C = \frac{(5x)^2}{2} + C = \boxed{\frac{25x^2}{2} + C}.$$

Equivalently $d(5x) = 5\,dx$, so the integral is $25\int x\,dx = \dfrac{25x^2}{2} + C$.

c. Integrating a differential undoes it:

$$\int d(\sin x) = \boxed{\sin x + C}.$$

d. With $u = x^2$:

$$\int e^{x^2}\,d(x^2) = \int e^u\,du = e^u + C = \boxed{e^{x^2} + C}.$$
