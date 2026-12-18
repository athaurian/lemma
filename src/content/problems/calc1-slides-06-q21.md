---
id: "calc1-slides-06-q21"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 21
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q21.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int x\sqrt[3]{x-4}\,dx$$

## Hint

Substitute $u = \sqrt[3]{x-4}$, so $u^3 = x-4$ and $3u^2\,du = dx$.

## Solution

Let $u = \sqrt[3]{x-4}$, which means $u^3 = x-4$ and $x = u^3+4$, with $3u^2\,du = dx$. Then

$$\int x\sqrt[3]{x-4}\,dx = \int \left(u^3+4\right)u\cdot 3u^2\,du = 3\int\left(u^6+4u^3\right)du = 3\left(\frac{u^7}{7}+u^4\right)+C.$$

Substituting back $u = (x-4)^{1/3}$,

$$\int x\sqrt[3]{x-4}\,dx = \boxed{\frac{3}{7}(x-4)^{7/3}+3(x-4)^{4/3}+C}.$$
