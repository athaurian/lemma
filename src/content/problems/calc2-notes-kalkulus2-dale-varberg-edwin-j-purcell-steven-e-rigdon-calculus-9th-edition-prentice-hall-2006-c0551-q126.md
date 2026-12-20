---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q126"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 34
question_label: "10.7 Exercise 34"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q126.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

34. Second Old Goat Problem: Do Problem 33 again, but assume that the pond has a fence around it so that, in forming the wedge $A$, the rope wraps around the fence (Figure 9). Hint: If you are exceedingly ambitious, try the method of this section. Better, note that in the wedge $A$,

$$\Delta A \approx \frac{1}{2}|PT|^2\,\Delta\phi$$

which leads to a Riemann sum for an integral. The final answer is $a^2(\pi k^2/2 + k^3/3)$, a result needed in Problem 35.

## Hint

Split the reachable region into the half-disk on the open side and the wedges swept as the rope wraps around the fence.

## Solution

Away from the pond, the goat grazes a half-disk of radius $ka$, with area

$$\frac{1}{2}\pi(ka)^2 = \frac{\pi k^2a^2}{2}.$$

On the pond side the rope wraps around the circular fence. After wrapping through angle $\phi$, the free length is $a(k - \phi)$, and the free end sweeps out

$$\Delta A \approx \frac{1}{2}\big(a(k - \phi)\big)^2\Delta\phi.$$

The rope is exhausted at $\phi = k$, and the same wedge occurs on both sides of the tether point, so

$$A_{\text{wrap}} = 2\int_0^k \frac{a^2}{2}(k - \phi)^2\,d\phi = a^2\int_0^k (k - \phi)^2\,d\phi = \frac{a^2k^3}{3}.$$

Adding the two parts,

$$A = a^2\left(\frac{\pi k^2}{2} + \frac{k^3}{3}\right).$$