---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q273"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 29
question_label: "10.2 Exercise 29"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q273.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 530)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 17-30, find the equation of the given central conic.

Hyperbola whose asymptotes are $x \pm 2y = 0$ and that goes through the point $(4, 3)$

## Hint

Try both orientations. The asymptotes have slope $\pm\frac{1}{2}$, and the point determines whether the transverse axis is horizontal or vertical.

## Solution

The asymptotes $x + 2y = 0$ and $x - 2y = 0$ are $y = \pm\frac{x}{2}$.

If the hyperbola were horizontal, $\frac{b}{a} = \frac{1}{2}$ and at $(4,3)$

$$\frac{16}{a^2} - \frac{9}{b^2} = \frac{16}{a^2} - \frac{36}{a^2} = -\frac{20}{a^2} = 1,$$

which is impossible. So it is vertical, $\frac{a}{b} = \frac{1}{2}$, that is $b = 2a$, and

$$\frac{9}{a^2} - \frac{16}{b^2} = \frac{9}{a^2} - \frac{4}{a^2} = \frac{5}{a^2} = 1 \implies a^2 = 5, \quad b^2 = 20.$$

The equation is

$$\frac{y^2}{5} - \frac{x^2}{20} = 1.$$
