---
id: "calc2-npc-lp-13-q38"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 38
question_label: "C8"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q38.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{\ln 2}\int_{0}^{e^{x}} ky^{2}\,dy\,dx$$

## Hint

The lamina is $0 \le x \le \ln 2$, $0 \le y \le e^{x}$, under the exponential curve. The density is $ky^{2}$.

## Solution

The lamina is $R = \left\{(x,y) : 0 \le x \le \ln 2,\ 0 \le y \le e^{x}\right\}$ and $\delta(x,y) = ky^{2}$.

Mass:

$$M = \int_{0}^{\ln 2} k\frac{e^{3x}}{3}\,dx = \frac{k}{3}\cdot\frac{8-1}{3} = \frac{7k}{9}.$$

First moments:

$$M_{y} = \int_{0}^{\ln 2}\int_{0}^{e^{x}} x\,ky^{2}\,dy\,dx = \frac{k}{3}\int_{0}^{\ln 2} x\,e^{3x}\,dx = \frac{k\left(24\ln 2 - 7\right)}{27},$$

$$M_{x} = \int_{0}^{\ln 2}\int_{0}^{e^{x}} y\,ky^{2}\,dy\,dx = \frac{k}{4}\int_{0}^{\ln 2} e^{4x}\,dx = \frac{15k}{16}.$$

Center of mass:

$$\bar{x} = \frac{(24\ln 2 - 7)/27}{7/9} = \frac{8\ln 2}{7} - \frac{1}{3}, \qquad \bar{y} = \frac{15/16}{7/9} = \frac{135}{112}.$$

$$\boxed{M = \frac{7k}{9}, \qquad (\bar{x},\bar{y}) = \left(\frac{8\ln 2}{7} - \frac{1}{3}, \frac{135}{112}\right)}$$
