---
id: "calc2-npc-lp-13-q40"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 40
question_label: "C10"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q40.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{\pi/2}\int_{0}^{\cos\theta} kr^{3}\sin\theta\,dr\,d\theta$$

## Hint

Here $\delta\cdot r = kr^{3}\sin\theta$, so $\delta = kr^{2}\sin\theta$. The lamina is the half-disk $r \le \cos\theta$, $0 \le \theta \le \frac{\pi}{2}$, that is the disk of radius $\frac{1}{2}$ centred at $\left(\frac{1}{2},0\right)$.

## Solution

The lamina is $R = \left\{(r,\theta) : 0 \le \theta \le \frac{\pi}{2},\ 0 \le r \le \cos\theta\right\}$ and $\delta(r,\theta) = kr^{2}\sin\theta$.

Mass:

$$M = k\int_{0}^{\pi/2}\sin\theta\cdot\frac{\cos^{4}\theta}{4}\,d\theta = \frac{k}{4}\cdot\frac{1}{5} = \frac{k}{20}.$$

First moments:

$$M_{y} = k\int_{0}^{\pi/2}\int_{0}^{\cos\theta} r\cos\theta\cdot r^{3}\sin\theta\,dr\,d\theta = \frac{k}{5}\int_{0}^{\pi/2}\cos^{6}\theta\sin\theta\,d\theta = \frac{k}{35},$$

$$M_{x} = k\int_{0}^{\pi/2}\int_{0}^{\cos\theta} r\sin\theta\cdot r^{3}\sin\theta\,dr\,d\theta = \frac{k}{5}\int_{0}^{\pi/2}\cos^{5}\theta\sin^{2}\theta\,d\theta = \frac{8k}{525}.$$

Center of mass:

$$\bar{x} = \frac{1/35}{1/20} = \frac{4}{7}, \qquad \bar{y} = \frac{8/525}{1/20} = \frac{32}{105}.$$

$$\boxed{M = \frac{k}{20}, \qquad (\bar{x},\bar{y}) = \left(\frac{4}{7}, \frac{32}{105}\right)}$$
