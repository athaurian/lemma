---
id: "calc2-uas-2025-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Kalkulus 2 Semester Genap 2025/2026"
paper_slug: "calc2-uas-2025"
question_number: 9
question_label: "9"
points: null
language: "id"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uas-2025-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UAS)/UAS Kalkulus2 Genap 2025-2026 (Unofficial Soft Copy).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an unofficial soft copy of the exam and provides no rubric or answer key. The solution was checked with SymPy in the verification script."
---

## Problem

9. Hitunglah volume benda padat yang dibatasi dari atas oleh paraboloid $z = x^2 + y^2$, dari bawah oleh bidang $z = 0$, dan di dalam silinder $x^2 + y^2 = 2x$.

## Hint

The base is the disk $x^2 + y^2 \le 2x$, whose polar equation is $r = 2\cos\theta$. Integrate $z = r^2$ over it in polar coordinates.

## Solution

The solid lies above $z = 0$ and below $z = x^2 + y^2$, over the disk enclosed by $x^2 + y^2 = 2x$, that is $(x-1)^2 + y^2 = 1$. In polar coordinates $x = r\cos\theta$, $y = r\sin\theta$, the cylinder becomes $r = 2\cos\theta$, described for $-\pi/2 \le \theta \le \pi/2$ with $0 \le r \le 2\cos\theta$. Hence
$$V = \iint_D (x^2 + y^2)\, dA = \int_{-\pi/2}^{\pi/2} \int_0^{2\cos\theta} r^2 \cdot r \, dr \, d\theta = \int_{-\pi/2}^{\pi/2} \frac{(2\cos\theta)^4}{4} \, d\theta = \int_{-\pi/2}^{\pi/2} 4\cos^4\theta \, d\theta.$$
Using $\cos^4\theta = \frac{3 + 4\cos(2\theta) + \cos(4\theta)}{8}$,
$$V = 4 \cdot \frac{3}{8} \cdot \pi = \frac{3\pi}{2} \approx 4.712.$$