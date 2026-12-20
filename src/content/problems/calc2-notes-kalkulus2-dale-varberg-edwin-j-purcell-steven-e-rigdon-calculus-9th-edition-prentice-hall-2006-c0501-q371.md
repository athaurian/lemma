---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q371"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 50
question_label: "10.3 Exercise 50"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q371.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 49–52, continue the directions for Problems 43–48. After finding $\cot 2\theta$, you will need to use one of the identities $\sin\theta = \pm\sqrt{(1-\cos 2\theta)/2}$ or $\cos\theta = \pm\sqrt{(1+\cos 2\theta)/2}$ in order to determine $\theta$.

$$11x^2 + 96xy + 39y^2 + 240x + 570y + 875 = 0$$

## Hint

$\cot 2\theta = \frac{11-39}{96} = -\frac{7}{24}$, which fits a $7$-$24$-$25$ triangle.

## Solution

$$\cot 2\theta = \frac{A-C}{B} = \frac{11-39}{96} = -\frac{7}{24}.$$

Since $2\theta$ is in the second quadrant, $\cos 2\theta = -\frac{7}{25}$. Then

$$\sin\theta = \sqrt{\frac{1+\frac{7}{25}}{2}} = \frac{4}{5}, \qquad \cos\theta = \sqrt{\frac{1-\frac{7}{25}}{2}} = \frac{3}{5}.$$

The rotation formulas are

$$x = \frac{3u-4v}{5}, \qquad y = \frac{4u+3v}{5}.$$

Substituting and simplifying,

$$11x^2 + 96xy + 39y^2 = 75u^2 - 25v^2, \qquad 240x + 570y = 600u + 150v.$$

The equation becomes

$$75u^2 - 25v^2 + 600u + 150v + 875 = 0, \qquad 3u^2 - v^2 + 24u + 6v + 35 = 0.$$

Complete the squares.

$$3(u+4)^2 - 48 - (v-3)^2 + 9 + 35 = 0, \qquad 3(u+4)^2 - (v-3)^2 = 4$$

$$\frac{(u+4)^2}{4/3} - \frac{(v-3)^2}{4} = 1$$

The graph is a hyperbola centered at $(u,v) = (-4,3)$ that opens along the $u$-direction.
