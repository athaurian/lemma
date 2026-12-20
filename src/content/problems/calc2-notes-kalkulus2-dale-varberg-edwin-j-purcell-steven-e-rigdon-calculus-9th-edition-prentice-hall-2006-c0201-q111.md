---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q111"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 18
question_label: "3.9 Exercise 18"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q111.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, an object is moving along a coordinate line subject to the indicated acceleration $a$ (in centimeters per second per second) with the initial velocity $v_0$ (in centimeters per second) and directed distance $s_0$ (in centimeters). Find both the velocity $v$ and directed distance $s$ after 2 seconds (see Example 4).

$$a = (1 + t)^{-4}; \quad v_0 = 0, \ s_0 = 10$$

## Hint

Integrate $a(t)$ once for $v$ and twice for $s$, using $v(0) = v_0$, $s(0) = s_0$.

## Solution

Since $v(0) = 0$ and $a = dv/dt = (1+t)^{-4}$,
$$v = -\frac{(1+t)^{-3}}{3} + \frac13 = \frac{1 - (1+t)^{-3}}{3}.$$
Since $s(0) = 10$,
$$s = \frac{t}{3} + \frac{1}{6(1+t)^2} + \frac{59}{6}.$$
At $t = 2$:
$$\boxed{v = \frac{26}{81} \approx 0.321 \text{ cm/s}}, \qquad \boxed{s = \frac{284}{27} \approx 10.519 \text{ cm}}.$$
