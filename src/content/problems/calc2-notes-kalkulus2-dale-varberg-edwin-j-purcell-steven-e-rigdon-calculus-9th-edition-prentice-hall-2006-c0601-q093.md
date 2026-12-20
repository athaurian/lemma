---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q093"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 61
question_label: "11.7 Exercise 61"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q093.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A car traveling at constant speed $v$ rounds a level curve, which we take to be a circle of radius $R$. If the car is to avoid sliding outward, the horizontal frictional force $\mathbf{F}$ exerted by the road on the tires must at least balance the centrifugal force pulling outward. The force $F$ satisfies $F = \mu m g$, where $\mu$ is the coefficient of friction, $m$ is the mass of the car, and $g$ is the acceleration of gravity. Thus, $\mu m g \ge m v^2/R$. Show that $v_R$, the speed beyond which skidding will occur, satisfies

$$v_R = \sqrt{\mu g R}$$

and use this to determine $v_R$ for a curve with $R = 400$ feet and $\mu = 0.4$. Use $g = 32$ feet per second per second.

## Hint

The critical speed solves $\mu m g = m v^2/R$.

## Solution

At the critical speed the friction just balances the outward force:

$$\mu m g = \frac{m v_R^2}{R} \implies v_R^2 = \mu g R \implies v_R = \sqrt{\mu g R}.$$

With $R = 400$, $\mu = 0.4$ and $g = 32$:

$$v_R = \sqrt{0.4\cdot 32\cdot 400} = \sqrt{5120} = 32\sqrt{5} \approx 71.6 \text{ ft/s}.$$
