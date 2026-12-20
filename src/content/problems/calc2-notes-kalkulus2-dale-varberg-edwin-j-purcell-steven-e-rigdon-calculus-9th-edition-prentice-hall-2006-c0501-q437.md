---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q437"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 47
question_label: "10.4 Exercise 47"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q437.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

47. Find the length of the curve with the given parametric equations
(a) $x = \sin\theta$, $y = \cos\theta$ for $0 \le \theta \le 2\pi$
(b) $x = \sin 3\theta$, $y = \cos 3\theta$ for $0 \le \theta \le 2\pi$
(c) Explain why the lengths in parts (a) and (b) are not equal.

## Hint

Both curves trace the unit circle. Compute each speed and integrate over the same interval.

## Solution

(a) Here $x' = \cos\theta$ and $y' = -\sin\theta$, so the speed is $\sqrt{\cos^2\theta + \sin^2\theta} = 1$ and
$$L = \int_0^{2\pi}1\,d\theta = 2\pi,$$
the circumference of the unit circle.

(b) Here $x' = 3\cos 3\theta$ and $y' = -3\sin 3\theta$, so the speed is $3$ and
$$L = \int_0^{2\pi}3\,d\theta = 6\pi,$$
three times the circumference.

(c) The two curves have the same trace, the unit circle, but different parametrizations. Over $0 \le \theta \le 2\pi$ the parameter $\theta$ in part (b) runs through the angle $3\theta$, so the point winds around the circle three times and travels three times as far. Arc length measures distance traveled along the curve, not merely the size of the trace, so it depends on how the curve is parametrized.
