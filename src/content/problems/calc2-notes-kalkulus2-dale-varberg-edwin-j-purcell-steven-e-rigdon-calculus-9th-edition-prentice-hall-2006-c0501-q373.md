---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q373"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 52
question_label: "10.3 Exercise 52"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q373.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 49–52, continue the directions for Problems 43–48. After finding $\cot 2\theta$, you will need to use one of the identities $\sin\theta = \pm\sqrt{(1-\cos 2\theta)/2}$ or $\cos\theta = \pm\sqrt{(1+\cos 2\theta)/2}$ in order to determine $\theta$.

$$16x^2 + 24xy + 9y^2 - 20x - 15y - 150 = 0$$

## Hint

$\cot 2\theta = \frac{16-9}{24} = \frac{7}{24}$, which again fits a $7$-$24$-$25$ triangle.

## Solution

$$\cot 2\theta = \frac{A-C}{B} = \frac{16-9}{24} = \frac{7}{24}.$$

Since $2\theta$ is in the first quadrant, $\cos 2\theta = \frac{7}{25}$. Then

$$\sin\theta = \sqrt{\frac{1-\frac{7}{25}}{2}} = \frac{3}{5}, \qquad \cos\theta = \sqrt{\frac{1+\frac{7}{25}}{2}} = \frac{4}{5}.$$

The rotation formulas are

$$x = \frac{4u-3v}{5}, \qquad y = \frac{3u+4v}{5}.$$

Substituting and simplifying,

$$16x^2 + 24xy + 9y^2 = 25u^2, \qquad -20x - 15y = -25u.$$

The equation becomes

$$25u^2 - 25u - 150 = 0, \qquad u^2 - u - 6 = 0, \qquad (u-3)(u+2) = 0.$$

The graph is the pair of parallel lines $u = 3$ and $u = -2$, a degenerate conic.
