---
id: "calc2-slides-01-differential-review-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 3
question_label: "Example 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

An object, initially at rest, falls due to gravity. Find its instantaneous velocity at $t = 3.8$ seconds and at $t = 5.4$ seconds.

## Hint

In feet, the distance fallen after $t$ seconds is $f(t) = 16t^{2}$. Instantaneous velocity at time $c$ is $v = \lim_{h \to 0} \frac{f(c+h) - f(c)}{h}$.

## Solution

With $f(t) = 16t^{2}$, at time $t = c$,

$$
v = \lim_{h \to 0} \frac{16(c+h)^2 - 16c^2}{h}
= \lim_{h \to 0} \frac{16c^2 + 32ch + 16h^2 - 16c^2}{h}
= \lim_{h \to 0} (32c + 16h) = 32c.
$$

Thus at $t = 3.8$ seconds, $v = 32(3.8) = 121.6$ feet per second, and at $t = 5.4$ seconds, $v = 32(5.4) = 172.8$ feet per second.
