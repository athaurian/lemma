---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q474"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 21
question_label: "11.5 Exercise 21"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q474.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 596)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-30, find the velocity $\mathbf{v}$, acceleration $\mathbf{a}$, and speed $s$ at the indicated time $t = t_1$.

21. $\mathbf{r}(t) = \frac{1}{t}\,\mathbf{i} + (t^2 - 1)^{-1}\,\mathbf{j} + t^4\,\mathbf{k}$; $t_1 = 2$

## Hint

Differentiate componentwise: $\mathbf{v} = \mathbf{r}'$ and $\mathbf{a} = \mathbf{r}''$, and the speed is $\|\mathbf{v}\|$.

## Solution

$\mathbf{v}(t) = -\frac{1}{t^2}\mathbf{i} - \frac{2t}{(t^2-1)^2}\mathbf{j} + 4t^3\mathbf{k}$ and $\mathbf{a}(t) = \frac{2}{t^3}\mathbf{i} + \frac{6t^2+2}{(t^2-1)^3}\mathbf{j} + 12t^2\mathbf{k}$. At $t = 2$:

$$\mathbf{v}(2) = -\frac14\mathbf{i} - \frac49\mathbf{j} + 32\mathbf{k}, \qquad \mathbf{a}(2) = \frac14\mathbf{i} + \frac{26}{27}\mathbf{j} + 48\mathbf{k}, \qquad s(2) = \sqrt{\frac{1}{16} + \frac{16}{81} + 1024}.$$