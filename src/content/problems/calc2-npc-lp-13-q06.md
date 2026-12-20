---
id: "calc2-npc-lp-13-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{0}^{1}\int_{x^{2}}^{x} \frac{y}{x^{2}+y^{2}}\,dy\,dx$$

## Hint

For fixed $x$ the inner antiderivative is $\frac{1}{2}\ln\left(x^{2}+y^{2}\right)$. Simplify the logarithm before integrating in $x$.

## Solution

$$\int_{x^{2}}^{x}\frac{y}{x^{2}+y^{2}}\,dy = \frac{1}{2}\left[\ln\left(x^{2}+y^{2}\right)\right]_{y=x^{2}}^{y=x} = \frac{1}{2}\left(\ln(2x^{2}) - \ln(x^{2}+x^{4})\right).$$

Since $x^{2}+x^{4} = x^{2}\left(1+x^{2}\right)$,

$$\frac{1}{2}\left(\ln 2 + 2\ln x - 2\ln x - \ln\left(1+x^{2}\right)\right) = \frac{1}{2}\left(\ln 2 - \ln\left(1+x^{2}\right)\right).$$

Thus

$$\int_{0}^{1}\int_{x^{2}}^{x} \frac{y}{x^{2}+y^{2}}\,dy\,dx = \frac{1}{2}\ln 2 - \frac{1}{2}\int_{0}^{1}\ln\left(1+x^{2}\right)dx.$$

By parts,

$$\int_{0}^{1}\ln\left(1+x^{2}\right)dx = \left[x\ln\left(1+x^{2}\right)\right]_{0}^{1} - \int_{0}^{1}\frac{2x^{2}}{1+x^{2}}\,dx = \ln 2 - 2 + \frac{\pi}{2}.$$

Therefore the value is

$$\frac{1}{2}\ln 2 - \frac{1}{2}\left(\ln 2 - 2 + \frac{\pi}{2}\right) = 1 - \frac{\pi}{4}.$$

$$\boxed{1 - \frac{\pi}{4}}$$
