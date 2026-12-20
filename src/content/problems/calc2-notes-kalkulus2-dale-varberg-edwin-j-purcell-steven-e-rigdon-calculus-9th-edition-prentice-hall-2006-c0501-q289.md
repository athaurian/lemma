---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q289"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 45
question_label: "10.2 Exercise 45"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q289.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 530)"
rubric_files: []
has_diagram: false
---

## Problem

How long is the *latus rectum* (chord through the focus perpendicular to the major axis) for the ellipse $x^2/a^2 + y^2/b^2 = 1$?

## Hint

The chord is at $x = c$, where $c^2 = a^2 - b^2$. Find $y$ there and double it.

## Solution

The foci are at $(\pm c, 0)$ with $c^2 = a^2 - b^2$. At $x = c$,

$$\frac{c^2}{a^2} + \frac{y^2}{b^2} = 1 \implies \frac{y^2}{b^2} = 1 - \frac{a^2 - b^2}{a^2} = \frac{b^2}{a^2} \implies y = \pm\frac{b^2}{a}.$$

The chord has length

$$\frac{2b^2}{a}.$$
