---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q257"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Chapter 11 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review"
question_number: 21
question_label: "11.10 Sample Test 21"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q257.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 624 / book p. 615)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the symmetric equations for the tangent line to the curve of Problem 20 at the point where $t = 2$. Also find the equation of the normal plane at this point.

## Hint

The tangent direction is $\mathbf{r}'(2)$ and the normal plane is perpendicular to it.

## Solution

$\mathbf{r}'(t) = \mathbf{i}+t\,\mathbf{j}+t^2\,\mathbf{k}$, so at $t=2$ the point is $(2,2,8/3)$ and the direction is $(1,2,4)$:

$$\frac{x-2}{1} = \frac{y-2}{2} = \frac{z-8/3}{4}.$$

The normal plane through $(2,2,8/3)$ with normal $(1,2,4)$:

$$(x-2)+2(y-2)+4\left(z-\tfrac{8}{3}\right) = 0 \implies x+2y+4z = \frac{50}{3} \implies 3x+6y+12z = 50.$$
