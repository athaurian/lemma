---
id: "calc1-slides-06-q02"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 2
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q02.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int \frac{a^{\tan t}}{\cos^2 t}\,dt$$

## Hint

Since $\dfrac{1}{\cos^2 t} = \sec^2 t$ is exactly the derivative of $\tan t$, substitute $u = \tan t$.

## Solution

Let $u = \tan t$. Then $du = \sec^2 t\,dt = \dfrac{dt}{\cos^2 t}$, so

$$\int \frac{a^{\tan t}}{\cos^2 t}\,dt = \int a^u\,du = \frac{a^u}{\ln a} + C = \boxed{\frac{a^{\tan t}}{\ln a} + C}$$

for $a > 0$, $a \neq 1$. When $a = 1$ the integral is $t + C$.
