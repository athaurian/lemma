---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q490"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 37
question_label: "11.5 Exercise 37"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q490.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-38, find the length of the curve with the given vector equation.

37. $\mathbf{r}(t) = t^3\,\mathbf{i} - 2t^2\,\mathbf{j} + 6t\,\mathbf{k}$; $0 \le t \le 1$

## Hint

Compute the speed and integrate numerically.

## Solution

$\mathbf{r}' = 3t^2\,\mathbf{i} - 4t\,\mathbf{j} + 6\,\mathbf{k}$, so

$$\|\mathbf{r}'\| = \sqrt{9t^4 + 16t^2 + 36}.$$

No elementary antiderivative is available, so

$$L = \int_0^1\sqrt{9t^4 + 16t^2 + 36}\,dt \approx 6.547.$$