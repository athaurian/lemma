---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q446"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 56
question_label: "10.4 Exercise 56"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q446.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integrals in Problems 55 and 56.

$$56.\ \int_1^{\sqrt{3}} xy\,dy,\ \text{where } x = \sec t,\ y = \tan t.$$

## Hint

Since $y = \tan t$ goes from $1$ to $\sqrt{3}$, $t$ goes from $\frac{\pi}{4}$ to $\frac{\pi}{3}$, and $dy = \sec^2 t\,dt$.

## Solution

With $x = \sec t$, $y = \tan t$ and $dy = \sec^2 t\,dt$, and with $t$ running from $\frac{\pi}{4}$ (where $\tan t = 1$) to $\frac{\pi}{3}$ (where $\tan t = \sqrt{3}$),
$$xy\,dy = \sec t\tan t\sec^2 t\,dt = \sec^3 t\tan t\,dt.$$
Since $\frac{d}{dt}\sec^3 t = 3\sec^3 t\tan t$,
$$\int_1^{\sqrt{3}} xy\,dy = \left[\frac{\sec^3 t}{3}\right]_{\pi/4}^{\pi/3} = \frac{8 - 2\sqrt{2}}{3}.$$
