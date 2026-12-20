---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q372"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 51
question_label: "10.3 Exercise 51"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q372.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 49–52, continue the directions for Problems 43–48. After finding $\cot 2\theta$, you will need to use one of the identities $\sin\theta = \pm\sqrt{(1-\cos 2\theta)/2}$ or $\cos\theta = \pm\sqrt{(1+\cos 2\theta)/2}$ in order to determine $\theta$.

$$34x^2 + 24xy + 41y^2 + 250y = -325$$

## Hint

$\cot 2\theta = \frac{34-41}{24} = -\frac{7}{24}$, the same angle as in the previous problem.

## Solution

$$\cot 2\theta = \frac{A-C}{B} = \frac{34-41}{24} = -\frac{7}{24}, \qquad \cos 2\theta = -\frac{7}{25}.$$

Then

$$\sin\theta = \frac{4}{5}, \qquad \cos\theta = \frac{3}{5},$$

so

$$x = \frac{3u-4v}{5}, \qquad y = \frac{4u+3v}{5}.$$

Substituting and simplifying,

$$34x^2 + 24xy + 41y^2 = 50u^2 + 25v^2, \qquad 250y = 200u + 150v.$$

The equation becomes

$$50u^2 + 25v^2 + 200u + 150v + 325 = 0, \qquad 2u^2 + v^2 + 8u + 6v + 13 = 0.$$

Complete the squares.

$$2(u+2)^2 - 8 + (v+3)^2 - 9 + 13 = 0, \qquad 2(u+2)^2 + (v+3)^2 = 4$$

$$\frac{(u+2)^2}{2} + \frac{(v+3)^2}{4} = 1$$

The graph is an ellipse centered at $(u,v) = (-2,-3)$.
