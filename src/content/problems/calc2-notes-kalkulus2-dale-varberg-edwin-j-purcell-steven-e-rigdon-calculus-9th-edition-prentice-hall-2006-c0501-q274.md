---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q274"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 30
question_label: "10.2 Exercise 30"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q274.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 530)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 17-30, find the equation of the given central conic.

Horizontal ellipse that goes through $(-5, 1)$ and $(-4, -2)$

## Hint

Write $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, let $u = \frac{1}{a^2}$ and $v = \frac{1}{b^2}$, and solve the resulting linear system for two points.

## Solution

Let $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $u = \frac{1}{a^2}$ and $v = \frac{1}{b^2}$. The two points give

$$25u + v = 1, \qquad 16u + 4v = 1.$$

From the first equation $v = 1 - 25u$. Substituting in the second,

$$16u + 4 - 100u = 1 \implies -84u = -3 \implies u = \frac{1}{28}.$$

Then $v = 1 - \frac{25}{28} = \frac{3}{28}$. Since $u < v$, we have $a^2 = 28 > b^2 = \frac{28}{3}$, so the ellipse is horizontal as required:

$$\frac{x^2}{28} + \frac{3y^2}{28} = 1, \qquad \text{that is, } x^2 + 3y^2 = 28.$$
