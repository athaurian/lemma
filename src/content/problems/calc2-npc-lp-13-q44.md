---
id: "calc2-npc-lp-13-q44"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 44
question_label: "C14"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q44.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{\pi/4}\int_{0}^{\sec\theta} kr^{2}\tan\theta\,dr\,d\theta$$

## Hint

$\delta\cdot r = kr^{2}\tan\theta$, so $\delta = kr\tan\theta$. The lamina is the triangle $0 \le x \le 1$, $0 \le y \le x$.

## Solution

Since $r = \sec\theta$ is $x = 1$ and $0 \le \theta \le \frac{\pi}{4}$ gives $0 \le y \le x$, the lamina is the triangle with vertices $(0,0)$, $(1,0)$, $(1,1)$. The density is $\delta(r,\theta) = kr\tan\theta$.

Mass:

$$M = \frac{k}{3}\int_{0}^{\pi/4}\tan\theta\sec^{3}\theta\,d\theta = \frac{k}{9}\left[\sec^{3}\theta\right]_{0}^{\pi/4} = \frac{k\left(2\sqrt{2}-1\right)}{9}.$$

First moments:

$$M_{y} = \frac{k}{4}\int_{0}^{\pi/4}\sec^{4}\theta\tan\theta\cos\theta\,d\theta = \frac{k}{4}\int_{0}^{\pi/4}\sec^{3}\theta\tan\theta\,d\theta = \frac{k\left(2\sqrt{2}-1\right)}{12},$$

$$M_{x} = \frac{k}{4}\int_{0}^{\pi/4}\sec^{3}\theta\tan^{2}\theta\,d\theta = \frac{k\left(3\sqrt{2}-\ln\left(1+\sqrt{2}\right)\right)}{32}.$$

Center of mass:

$$\bar{x} = \frac{(2\sqrt{2}-1)/12}{(2\sqrt{2}-1)/9} = \frac{3}{4}, \qquad \bar{y} = \frac{9\left(3\sqrt{2}-\ln\left(1+\sqrt{2}\right)\right)}{32\left(2\sqrt{2}-1\right)}.$$

$$\boxed{M = \frac{k\left(2\sqrt{2}-1\right)}{9}, \qquad (\bar{x},\bar{y}) = \left(\frac{3}{4}, \frac{9\left(3\sqrt{2}-\ln\left(1+\sqrt{2}\right)\right)}{32\left(2\sqrt{2}-1\right)}\right)}$$
