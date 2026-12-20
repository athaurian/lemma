---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q323"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps112"
question_number: 33
question_label: "11.2 Exercise 33"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 574)"
rubric_files: []
has_diagram: false
---

## Problem

33. Let the weights at $A$, $B$, and $C$ of Problem 31 be $3w$, $4w$, and $5w$, respectively. Determine the three angles at $P$ at equilibrium. What geometric quantity (as in Problem 32) is now minimized?

## Hint

The tensions are proportional to the weights, and three forces summing to zero satisfy $c^2 = a^2 + b^2 + 2ab\cos\gamma$ for the angle $\gamma$ between the forces of magnitudes $a$ and $b$.

## Solution

The tensions are $3w$, $4w$, $5w$ along $PA$, $PB$, $PC$. For three vectors summing to zero, the angle $\gamma$ between those of magnitudes $a$ and $b$ satisfies

$$\cos\gamma = \frac{c^2 - a^2 - b^2}{2ab},$$

where $c$ is the third magnitude. Hence:

- between $3w$ and $4w$ (third $5w$): $\cos\gamma = (25-9-16)/24 = 0$, so $\gamma = 90^\circ$.
- between $3w$ and $5w$ (third $4w$): $\cos\gamma = (16-9-25)/30 = -0.6$, so $\gamma \approx 126.87^\circ$.
- between $4w$ and $5w$ (third $3w$): $\cos\gamma = (9-16-25)/40 = -0.8$, so $\gamma \approx 143.13^\circ$.

The angles sum to $360^\circ$ as required. By the same center-of-gravity argument as in Problem 32, the quantity minimized is the weighted sum of distances

$$3|PA| + 4|PB| + 5|PC|.$$
