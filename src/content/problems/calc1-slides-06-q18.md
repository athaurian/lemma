---
id: "calc1-slides-06-q18"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 18
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q18.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 31)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(m ganjil, n sembarang bilangan) Carilah

$$\int \tan^3 x\sec^{-\frac{1}{2}} x\,dx$$

## Hint

The power of $\tan$ is odd, so keep $\sec x\tan x\,dx$ for the differential and rewrite $\tan^2 x$ as $\sec^2 x-1$.

## Solution

$$\int \tan^3 x\sec^{-\frac{1}{2}} x\,dx = \int \tan^2 x\,\sec^{-\frac{3}{2}} x\,\sec x\tan x\,dx = \int \left(\sec^2 x-1\right)\sec^{-\frac{3}{2}} x\,\sec x\tan x\,dx.$$

With $u = \sec x$ and $du = \sec x\tan x\,dx$,

$$\int \left(u^2-1\right)u^{-\frac{3}{2}}\,du = \int\left(u^{\frac{1}{2}}-u^{-\frac{3}{2}}\right)du = \frac{2}{3}u^{\frac{3}{2}}+2u^{-\frac{1}{2}}+C.$$

Substituting back,

$$\int \tan^3 x\sec^{-\frac{1}{2}} x\,dx = \boxed{\frac{2}{3}\sec^{\frac{3}{2}} x+2\sec^{-\frac{1}{2}} x+C}.$$
