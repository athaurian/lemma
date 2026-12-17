---
id: "calc1-worksheet-11-q04"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 11: Integral Tentu"
paper_slug: "calc1-worksheet-11"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-11-q04.py"
source_files:
  - "calc_01/worksheets/worksheet_11_reg.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Recovered on 2026-12-17 from 300 dpi render crops of the embedded equation images on page 5. The three given values and parts a to d were checked against their pixel masks, and hosted math-OCR agreed with the final reading."
---

## Problem

4. Diketahui $\int_0^3 f(x)\,dx = 2$, $\int_3^6 f(x)\,dx = -5$, dan $\int_3^6 g(x)\,dx = 1$. Tentukan hasil dari integral-integral berikut.

a. $\int_0^3 5f(x)\,dx$

b. $\int_3^6 (-3g(x))\,dx$

c. $\int_3^6 (3f(x) - g(x))\,dx$

d. $\int_6^3 (f(x) + 2g(x))\,dx$

## Hint

Linearity of the definite integral lets you pull constants out and split sums: $\int (\alpha f + \beta g) = \alpha\int f + \beta\int g$. Reversing the limits flips the sign: $\int_b^a = -\int_a^b$.

## Solution

The given values are

$$\int_0^3 f(x)\,dx = 2, \qquad \int_3^6 f(x)\,dx = -5, \qquad \int_3^6 g(x)\,dx = 1.$$

**a.** Linearity of the definite integral extracts the constant factor:

$$\int_0^3 5f(x)\,dx = 5\int_0^3 f(x)\,dx = 5\cdot 2 = \boxed{10}.$$

**b.** Here the limits match the given interval of $g$:

$$\int_3^6 (-3g(x))\,dx = -3\int_3^6 g(x)\,dx = -3\cdot 1 = \boxed{-3}.$$

**c.** Split the integral over the sum and pull out the coefficients:

$$\int_3^6 (3f(x) - g(x))\,dx = 3\int_3^6 f(x)\,dx - \int_3^6 g(x)\,dx = 3(-5) - 1 = \boxed{-16}.$$

**d.** The limits are reversed, so swap them and change the sign, then split:

$$\int_6^3 (f(x) + 2g(x))\,dx = -\int_3^6 (f(x) + 2g(x))\,dx = -\left(\int_3^6 f(x)\,dx + 2\int_3^6 g(x)\,dx\right) = -(-5 + 2\cdot 1) = \boxed{3}.$$
