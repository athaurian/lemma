---
id: "calc2-uas-2025-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Kalkulus 2 Semester Genap 2025/2026"
paper_slug: "calc2-uas-2025"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uas-2025-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UAS)/UAS Kalkulus2 Genap 2025-2026 (Unofficial Soft Copy).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an unofficial soft copy of the exam and provides no rubric or answer key. The solution was checked with SymPy in the verification script."
  - "The requested sketch is described by its computed key features instead of being embedded, because the source prints no figure."
---

## Problem

3. Sketsakan daerah yang berada di luar lingkaran $r = 2$ dan di dalam lemniskat $r^2 = 8\cos(2\theta)$, dan carilah luasnya.

## Hint

Find where the two curves meet, then integrate $\frac{1}{2}\left(r_{\text{lemniscate}}^2 - r_{\text{circle}}^2\right)$ over the angles where the lemniscate is the outer curve.

## Solution

The lemniscate exists where $\cos(2\theta) \ge 0$. The curves meet where $8\cos(2\theta) = 4$, that is $\cos(2\theta) = 1/2$, which gives $\theta = \pm\pi/6$ in the right loop (and $\theta = \pi \pm \pi/6$ in the left loop). Between these angles the lemniscate lies outside the circle, and the region consists of two congruent slivers, one in each loop.

The area of the right sliver is
$$\frac{1}{2}\int_{-\pi/6}^{\pi/6} \left(8\cos(2\theta) - 4\right) d\theta = \left[2\sin(2\theta) - 2\theta\right]_{-\pi/6}^{\pi/6} = 2\sqrt{3} - \frac{2\pi}{3}.$$

Doubling for the left loop gives
$$A = 4\sqrt{3} - \frac{4\pi}{3} \approx 2.739.$$

For the sketch: the lemniscate is a figure-eight whose loops open along the x-axis and reach $r = 2\sqrt{2}$ at $\theta = 0$ and $\theta = \pi$, while the circle is centered at the origin with radius $2$. The shaded region is the part of each loop outside the circle, hugging the x-axis near the tips of the lemniscate between $\theta = \pm\pi/6$ (respectively $\theta = \pi \pm \pi/6$).