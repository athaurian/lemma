---
id: "calc1-slides-06-q16"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 16
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q16.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 29)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int \tan^5 x\,dx$$

## Hint

Write $\tan^5 x = \tan^3 x\left(\sec^2 x-1\right)$ and repeat the trick on the remaining odd power of $\tan$.

## Solution

$$\int \tan^5 x\,dx = \int \tan^3 x\left(\sec^2 x-1\right)dx = \int\tan^3 x\sec^2 x\,dx - \int\tan^3 x\,dx.$$

For the second integral, write $\tan^3 x = \tan x\left(\sec^2 x-1\right)$,

$$\int\tan^3 x\,dx = \int\tan x\sec^2 x\,dx - \int\tan x\,dx.$$

The first two pieces are substitutions with $u = \tan x$,

$$\int\tan^3 x\sec^2 x\,dx = \frac{\tan^4 x}{4}, \qquad \int\tan x\sec^2 x\,dx = \frac{\tan^2 x}{2},$$

and $\displaystyle\int\tan x\,dx = -\ln|\cos x|$. Combining everything,

$$\int \tan^5 x\,dx = \boxed{\frac{1}{4}\tan^4 x-\frac{1}{2}\tan^2 x-\ln|\cos x|+C}.$$
