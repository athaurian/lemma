---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q134"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q134.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

A hole with radius 2.5 centimeters is drilled in the lamina described in Problem 34. The location of the hole is shown in Figure 23. Find the centroid of the resulting lamina.

## Hint

Treat the hole as negative area. Its area is $\pi(2.5)^2$ and its center, from Figure 23, is 4 cm from the left edge and 10 cm above the bottom edge.

## Solution

Use the approximation of Problem 34 for the original lamina: area $A = 355 \text{ cm}^2$, centroid $(\bar{x}, \bar{y}) = \left(\frac{1299}{284}, \frac{5235}{284}\right)$ with $y$ measured from the bottom edge.

From Figure 23 the circular hole has radius 2.5 cm, so its area is

$$A_h = \pi(2.5)^2 = \frac{25\pi}{4} \approx 19.635 \text{ cm}^2,$$

and its center is 4 cm from the left edge and 10 cm above the bottom edge.

Treating the hole as negative area,

$$\bar{x}' = \frac{A\bar{x} - A_h\cdot 4}{A - A_h} = \frac{1623.75 - 25\pi}{355 - \frac{25\pi}{4}} \approx 4.608,$$

$$\bar{y}' = \frac{A\bar{y} - A_h\cdot 10}{A - A_h} = \frac{6543.75 - \frac{125\pi}{2}}{355 - \frac{25\pi}{4}} \approx 18.927.$$

The centroid of the drilled lamina is about 4.61 cm from the left edge and 18.93 cm above the bottom edge.

$$\boxed{(\bar{x}', \bar{y}') \approx (4.608,\ 18.927) \text{ cm}}$$
