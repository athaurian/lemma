---
id: "calc1-worksheet-08-q03"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 8: Integral Tak Tentu & Teknik Integrasi"
paper_slug: "calc1-worksheet-08"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-08-q03.py"
source_files:
  - "calc_01/worksheets/worksheet_08.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

3. Jika $f(x) = x^5 - 2x^2 + 1$, tentukan antiturunannya, yaitu $F(x)$, yang memenuhi kondisi $F(0) = 1$

## Hint

Integrate $f$ term by term, keeping a constant $C$ in the general antiderivative, then use $F(0) = 1$ to determine $C$.

## Solution

The general antiderivative is

$$F(x) = \int \left(x^5 - 2x^2 + 1\right)\,dx = \frac{x^6}{6} - \frac{2x^3}{3} + x + C.$$

The condition $F(0) = 1$ forces $C = 1$, so

$$F(x) = \boxed{\frac{x^6}{6} - \frac{2x^3}{3} + x + 1}.$$

Check: $F'(x) = x^5 - 2x^2 + 1 = f(x)$ and $F(0) = 1$.
