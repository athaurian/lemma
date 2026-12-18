---
id: "calc1-notes-varberg-calculus-c0378-q129"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.2"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-2"
question_number: 71
question_label: "71"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q129.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)"
rubric_files: []
has_diagram: false
---

## Problem

Find the centroid of the region bounded by $y = \ln x^2$ and the $x$-axis from $x = 1$ to $x = e$.

## Hint

Compute the area and the moments $\int x f(x)\,dx$ and $\int \frac{f(x)^2}{2}\,dx$.

## Solution

Here $y = 2\ln x$ and the area is $A = \int_1^e 2\ln x\,dx = 2$. Then $\bar x = \frac{1}{A}\int_1^e 2x\ln x\,dx = \frac{1}{2}\cdot\frac{e^2+1}{2} = \frac{e^2+1}{4}$ and $\bar y = \frac{1}{A}\int_1^e \frac{(2\ln x)^2}{2}dx = \frac{1}{2}\cdot 2(e-2) = e-2$. The centroid is $\boxed{\left(\frac{e^2+1}{4},\ e-2\right)}$.
