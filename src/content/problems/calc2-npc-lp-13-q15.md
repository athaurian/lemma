---
id: "calc2-npc-lp-13-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{0}^{\ln 2}\int_{0}^{e^{x}} \frac{1}{y+1}\,dy\,dx$$

Revisi (opsional apabila mau mengerjakan ulang soal ini bagi yang sudah mengumpulkan pekerjaan soal aslinya):

$$\int_{0}^{\ln 2}\int_{0}^{e^{x}-1} \frac{1}{y+1}\,dy\,dx$$

## Hint

The inner integral is $\ln\left(e^{x}+1\right)$. The printed version has no elementary antiderivative, so reduce it by parts and evaluate numerically. The revision collapses to $\ln\left(e^{x}\right) = x$.

## Solution

For the printed problem,

$$\int_{0}^{e^{x}}\frac{1}{y+1}\,dy = \ln\left(e^{x}+1\right).$$

Integration by parts gives

$$\int_{0}^{\ln 2}\ln\left(e^{x}+1\right)dx = \left[x\ln\left(e^{x}+1\right)\right]_{0}^{\ln 2} - \int_{0}^{\ln 2}\frac{x\,e^{x}}{e^{x}+1}\,dx = \ln 2\ln 3 - \int_{0}^{\ln 2}\frac{x\,e^{x}}{e^{x}+1}\,dx.$$

The remaining integral is non-elementary. Numerically,

$$\ln 2\ln 3 - \int_{0}^{\ln 2}\frac{x\,e^{x}}{e^{x}+1}\,dx \approx 0.6142793335.$$

For the revision the upper limit is $e^{x}-1$, so

$$\int_{0}^{e^{x}-1}\frac{1}{y+1}\,dy = \ln\left(e^{x}\right) = x,$$

and

$$\int_{0}^{\ln 2} x\,dx = \left[\frac{x^{2}}{2}\right]_{0}^{\ln 2} = \frac{\left(\ln 2\right)^{2}}{2}.$$

$$\boxed{0.6142793335 \text{ (printed)}, \qquad \frac{\left(\ln 2\right)^{2}}{2} \text{ (revisi)}}$$
