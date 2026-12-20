---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q110"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 17
question_label: "3.9 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q110.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, an object is moving along a coordinate line subject to the indicated acceleration $a$ (in centimeters per second per second) with the initial velocity $v_0$ (in centimeters per second) and directed distance $s_0$ (in centimeters). Find both the velocity $v$ and directed distance $s$ after 2 seconds (see Example 4).

$$a = t; \quad v_0 = 3, \ s_0 = 0$$

## Hint

Integrate $a(t)$ once for $v$ and twice for $s$, using $v(0) = v_0$, $s(0) = s_0$.

## Solution

Since $v(0) = 3$ and $a = dv/dt = t$,
$$v = \frac{t^2}{2} + 3.$$
Since $s(0) = 0$,
$$s = \frac{t^3}{6} + 3t.$$
At $t = 2$:
$$\boxed{v = 5 \text{ cm/s}}, \qquad \boxed{s = \frac{22}{3} \approx 7.333 \text{ cm}}.$$
