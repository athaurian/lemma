---
id: "calc1-slides-06-q22"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 22
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q22.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide ends after 'Maka', so its worked solution is incomplete. The solution here completes it."
---

## Problem

Carilah

$$\int x\sqrt[5]{x^2+2x+1}\,dx$$

## Hint

$x^2+2x+1 = (x+1)^2$, so the fifth root is $(x+1)^{2/5}$. Substitute $u = \sqrt[5]{x+1}$.

## Solution

Since $x^2+2x+1 = (x+1)^2$, the integrand is $x(x+1)^{2/5}$. Let $u = \sqrt[5]{x+1}$, which means $u^5 = x+1$ and $x = u^5-1$, with $5u^4\,du = dx$. Then

$$\int x(x+1)^{2/5}\,dx = \int \left(u^5-1\right)u^2\cdot 5u^4\,du = 5\int\left(u^{11}-u^6\right)du = 5\left(\frac{u^{12}}{12}-\frac{u^7}{7}\right)+C.$$

Substituting back $u = (x+1)^{1/5}$,

$$\int x\sqrt[5]{x^2+2x+1}\,dx = \boxed{\frac{5}{12}(x+1)^{12/5}-\frac{5}{7}(x+1)^{7/5}+C}.$$
