---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q489"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 36
question_label: "11.5 Exercise 36"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q489.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-38, find the length of the curve with the given vector equation.

36. $\mathbf{r}(t) = t^2\,\mathbf{i} - 2t^3\,\mathbf{j} + 6t^2\,\mathbf{k}$; $0 \le t \le 1$

## Hint

Factor the speed as $2t\sqrt{9t^2 + 37}$.

## Solution

$\mathbf{r}' = 2t\,\mathbf{i} - 6t^2\,\mathbf{j} + 12t\,\mathbf{k}$, so

$$\|\mathbf{r}'\|^2 = 4t^2 + 36t^4 + 144t^2 = 36t^4 + 148t^2 = 4t^2(9t^2 + 37), \qquad \|\mathbf{r}'\| = 2t\sqrt{9t^2 + 37}.$$

$$L = \int_0^1 2t\sqrt{9t^2 + 37}\,dt = \left[\frac{2}{27}(9t^2 + 37)^{3/2}\right]_0^1 = \frac{2}{27}\left(46\sqrt{46} - 37\sqrt{37}\right).$$