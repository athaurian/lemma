---
id: "calc2-npc-lp-13-q42"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 42
question_label: "C12"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q42.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{-\pi/2}^{\pi/2}\int_{0}^{1+\cos\theta} kr^{2}\,dr\,d\theta$$

## Hint

$\delta\cdot r = kr^{2}$, so $\delta = kr$. The lamina is the right half of the cardioid $r = 1+\cos\theta$, which is symmetric about the polar axis, so $\bar{y} = 0$.

## Solution

The lamina is $R = \left\{(r,\theta) : -\frac{\pi}{2} \le \theta \le \frac{\pi}{2},\ 0 \le r \le 1+\cos\theta\right\}$ with density $\delta(r,\theta) = kr$. It is symmetric about the $x$-axis, so $M_{x} = 0$ and $\bar{y} = 0$.

Mass:

$$M = \frac{k}{3}\int_{-\pi/2}^{\pi/2}\left(1+\cos\theta\right)^{3}d\theta = \frac{k}{3}\left(\pi + 6 + \frac{3\pi}{2} + \frac{4}{3}\right) = \frac{k\left(44+15\pi\right)}{18}.$$

Moment about the $y$-axis:

$$M_{y} = \frac{k}{4}\int_{-\pi/2}^{\pi/2}\cos\theta\left(1+\cos\theta\right)^{4}d\theta = \frac{k}{4}\left(\frac{166}{15} + \frac{7\pi}{2}\right) = \frac{k\left(105\pi + 332\right)}{120}.$$

Center of mass:

$$\bar{x} = \frac{(105\pi+332)/120}{(44+15\pi)/18} = \frac{3\left(105\pi+332\right)}{20\left(44+15\pi\right)}.$$

$$\boxed{M = \frac{k\left(44+15\pi\right)}{18}, \qquad (\bar{x},\bar{y}) = \left(\frac{3\left(105\pi+332\right)}{20\left(44+15\pi\right)}, 0\right)}$$
