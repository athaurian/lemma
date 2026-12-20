---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q314"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps112"
question_number: 24
question_label: "11.2 Exercise 24"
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

24. What heading and airspeed are required for an airplane to fly $837$ miles per hour due north if a wind of $63$ miles per hour is blowing in the direction S $11.5^\circ$ E?

## Hint

The air velocity plus the wind must equal $\langle 0, 837\rangle$.

## Solution

The wind points S $11.5^\circ$ E, so

$$\mathbf{w} = 63\langle \sin 11.5^\circ,\, -\cos 11.5^\circ\rangle \approx \langle 12.56,\, -61.74\rangle.$$

Let the air velocity be $\langle x, y\rangle$. Then $\langle x + 12.56,\, y - 61.74\rangle = \langle 0, 837\rangle$, so $x \approx -12.56$ and $y \approx 898.74$. The airspeed is

$$v = \sqrt{12.56^2 + 898.74^2} \approx 899 \text{ mph},$$

and the heading is north, tilted west by $\arctan(12.56/898.74) \approx 0.8^\circ$, that is, N $0.8^\circ$ W.
