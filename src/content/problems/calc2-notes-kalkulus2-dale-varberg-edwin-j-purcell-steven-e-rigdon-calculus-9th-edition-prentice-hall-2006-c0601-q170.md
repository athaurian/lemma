---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q170"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps119"
question_number: 33
question_label: "11.9 Exercise 33"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q170.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 622 / book p. 613)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the great-circle distance from St. Paul (longitude $93.1^\circ$ W, latitude $45^\circ$ N) to Oslo (longitude $10.5^\circ$ E, latitude $59.6^\circ$ N). See Example 7.

## Hint

Use $\cos\gamma = \cos(\alpha_1-\alpha_2)\cos\beta_1\cos\beta_2 + \sin\beta_1\sin\beta_2$, with W negative, and $d = 3960\gamma$.

## Solution

With $\alpha_1 = -93.1^\circ$, $\beta_1 = 45^\circ$, $\alpha_2 = 10.5^\circ$, $\beta_2 = 59.6^\circ$, the longitude difference is $103.6^\circ$ and

$$\cos\gamma = \cos(103.6^\circ)\cos 45^\circ\cos 59.6^\circ + \sin 45^\circ\sin 59.6^\circ \approx -0.0841+0.6099 = 0.5258.$$

So $\gamma \approx 1.0172$ radians and

$$d = 3960\gamma \approx 4028 \text{ miles}.$$
