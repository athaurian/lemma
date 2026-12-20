---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q737
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q737.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

37. Suppose that $xy + y^3 = 2$. Then implicit differentiation twice with respect to $x$ yields in turn:

(a) $xy' + y + 3y^2y' = 0$

(b) $xy'' + y' + y' + 3y^2y'' + 6y(y')^2 = 0$.

Solve (a) for $y'$ and substitute in (b), and then solve for $y''$.

## Hint

Part (a) is linear in $y'$. After substituting into (b), everything containing $y'$ can be written in terms of $x$ and $y$ alone.

## Solution

From (a):

$$y'\left(x + 3y^2\right) = -y \iff y' = -\frac{y}{x + 3y^2}.$$

Substitute this into (b), which reads $y''\left(x + 3y^2\right) + 2y' + 6y(y')^2 = 0$:

$$y''\left(x + 3y^2\right) = -2y' - 6y(y')^2 = \frac{2y}{x + 3y^2} - \frac{6y^3}{\left(x + 3y^2\right)^2}.$$

Put the right side over the common denominator $\left(x + 3y^2\right)^2$:

$$-2y' - 6y(y')^2 = \frac{2y\left(x + 3y^2\right) - 6y^3}{\left(x + 3y^2\right)^2} = \frac{2xy}{\left(x + 3y^2\right)^2}.$$

Therefore

$$y'' = \frac{2xy}{\left(x + 3y^2\right)^3}.$$
