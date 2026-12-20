---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q488"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 35
question_label: "11.5 Exercise 35"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q488.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-38, find the length of the curve with the given vector equation.

35. $\mathbf{r}(t) = \sqrt6\,t^2\,\mathbf{i} + \frac{2}{3}t^3\,\mathbf{j} + 6t\,\mathbf{k}$; $3 \le t \le 6$

## Hint

The speed simplifies to $2(t^2 + 3)$.

## Solution

$\mathbf{r}' = 2\sqrt6\,t\,\mathbf{i} + 2t^2\,\mathbf{j} + 6\mathbf{k}$, so

$$\|\mathbf{r}'\|^2 = 24t^2 + 4t^4 + 36 = 4(t^2 + 3)^2, \qquad \|\mathbf{r}'\| = 2(t^2 + 3).$$

$$L = \int_3^6 2(t^2 + 3)\,dt = \left[\frac{2t^3}{3} + 6t\right]_3^6 = (144 + 36) - (18 + 18) = 144.$$