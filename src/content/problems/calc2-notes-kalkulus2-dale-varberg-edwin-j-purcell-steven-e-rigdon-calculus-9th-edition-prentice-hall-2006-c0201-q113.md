---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q113"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 20
question_label: "3.9 Exercise 20"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q113.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, an object is moving along a coordinate line subject to the indicated acceleration $a$ (in centimeters per second per second) with the initial velocity $v_0$ (in centimeters per second) and directed distance $s_0$ (in centimeters). Find both the velocity $v$ and directed distance $s$ after 2 seconds (see Example 4).

$$a = (3t + 1)^{-3}; \quad v_0 = 4, \ s_0 = 0$$

## Hint

Integrate $a(t)$ once for $v$ and twice for $s$, using $v(0) = v_0$, $s(0) = s_0$.

## Solution

Since $v(0) = 4$ and $a = dv/dt = (3t+1)^{-3}$,
$$v = \frac{25}{6} - \frac{1}{6(3t+1)^2}.$$
Since $s(0) = 0$,
$$s = \frac{25t}{6} + \frac{1}{18(3t+1)} - \frac{1}{18}.$$
At $t = 2$:
$$\boxed{v = \frac{25}{6} - \frac{1}{294} \approx 4.163 \text{ cm/s}}, \qquad \boxed{s = \frac{58}{7} \approx 8.286 \text{ cm}}.$$
