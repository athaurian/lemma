---
id: "calc2-npc-lp-09-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 28
question_label: "B8"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kedua kurva.

$$r^2 = 4\cos 2\theta \qquad \text{dan} \qquad r = 2$$

## Hint

Compare the two radii: the lemniscate always satisfies $r^2 \le 4$, so it lies inside the circle. The common area is just the area of the lemniscate.

## Solution

**Intersection points.** Substituting $r = 2$ into $r^2 = 4\cos 2\theta$ gives $4 = 4\cos 2\theta$, so $\cos 2\theta = 1$ and $\theta = 0$ or $\theta = \pi$. The points are $(2,0)$ and $(-2,0)$.

**Sketch.** The lemniscate $r^2 = 4\cos 2\theta$ has two petals along the polar axis with tips exactly on the circle $r = 2$ at $(\pm 2, 0)$. Wherever the lemniscate is defined, $r^2 = 4\cos 2\theta \le 4$, so it lies entirely inside the circle.

**Area.** Inside both means inside the lemniscate:

$$A = 2\cdot\frac{1}{2}\int_{-\pi/4}^{\pi/4} 4\cos 2\theta \, d\theta = \int_{-\pi/4}^{\pi/4} 4\cos 2\theta \, d\theta = \Big[ 2\sin 2\theta \Big]_{-\pi/4}^{\pi/4} = \boxed{4}.$$

