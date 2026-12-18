---
id: "calc1-slides-06-q25"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 25
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q25.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 42)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide stops at 'maka diperoleh:' without the final steps. The solution here completes it."
---

## Problem

Carilah

$$\int \frac{dx}{x^2+2x+26}$$

## Hint

Complete the square: $x^2+2x+26 = (x+1)^2+25$. Then substitute $u = x+1$ and use the arctangent form.

## Solution

Complete the square,

$$x^2+2x+26 = x^2+2x+1+25 = (x+1)^2+25.$$

Let $u = x+1$, so $du = dx$, and

$$\int\frac{dx}{x^2+2x+26} = \int\frac{du}{u^2+25}.$$

With $u = 5\tan t$, $du = 5\sec^2 t\,dt$ and $u^2+25 = 25\sec^2 t$, so

$$\int\frac{du}{u^2+25} = \frac{1}{5}\int dt = \frac{1}{5}\tan^{-1}\frac{u}{5}+C.$$

Substituting back,

$$\int\frac{dx}{x^2+2x+26} = \boxed{\frac{1}{5}\tan^{-1}\frac{x+1}{5}+C}.$$
