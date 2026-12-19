---
id: "calc2-uas-2025-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Kalkulus 2 Semester Genap 2025/2026"
paper_slug: "calc2-uas-2025"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uas-2025-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UAS)/UAS Kalkulus2 Genap 2025-2026 (Unofficial Soft Copy).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an unofficial soft copy of the exam and provides no rubric or answer key. The solution was checked with SymPy in the verification script."
  - "The requested sketch is described by its computed key points instead of being embedded, because the source prints no figure."
---

## Problem

2. Diberikan kurva polar $r = 6\sin(2\theta)$.

(a) Periksa kesimetrian kurva berikut.

(b) Sketsakan kurva tersebut.

## Hint

Test the curve against the standard polar symmetry substitutions, and follow the radius as $2\theta$ sweeps one full period to see the petals.

## Solution

(a) Let $f(\theta) = 6\sin(2\theta)$. The curve is symmetric about the polar axis, the line $\theta = \pi/2$, and the pole:

- Polar axis: replacing $(r, \theta)$ by $(-r, \pi - \theta)$ keeps the equation satisfied, because $6\sin(2(\pi - \theta)) = -6\sin(2\theta)$.
- Line $\theta = \pi/2$: replacing $(r, \theta)$ by $(-r, -\theta)$ keeps the equation satisfied, because $6\sin(-2\theta) = -6\sin(2\theta)$.
- Pole: replacing $(r, \theta)$ by $(r, \theta + \pi)$ keeps the equation satisfied, because $6\sin(2\theta + 2\pi) = 6\sin(2\theta)$.

Equivalently, the curve has the Cartesian equation $(x^2 + y^2)^3 = 144x^2y^2$, which does not change under $x \to -x$, under $y \to -y$, or under $x \leftrightarrow y$.

(b) The curve is a four-petal rose. It passes through the pole when $2\theta = k\pi$, that is $\theta = k\pi/2$, and $|r|$ reaches its maximum $6$ when $2\theta = \pi/2 + k\pi$, that is $\theta = \pi/4 + k\pi/2$. One period gives:

| $\theta$ | $0$ | $\pi/4$ | $\pi/2$ | $3\pi/4$ | $\pi$ | $5\pi/4$ | $3\pi/2$ | $7\pi/4$ | $2\pi$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $r$ | $0$ | $6$ | $0$ | $-6$ | $0$ | $6$ | $0$ | $-6$ | $0$ |

Negative values of $r$ are plotted through the pole, so the petals point along the diagonals $\theta = \pi/4$, $3\pi/4$, $5\pi/4$, $7\pi/4$, each of length $6$. The sketch is that four-petal rose, symmetric about both coordinate axes and the pole.