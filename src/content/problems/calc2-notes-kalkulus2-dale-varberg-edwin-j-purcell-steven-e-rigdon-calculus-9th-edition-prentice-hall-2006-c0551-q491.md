---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q491"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 38
question_label: "11.5 Exercise 38"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q491.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-38, find the length of the curve with the given vector equation.

38. $\mathbf{r}(t) = \sqrt7\,t\,\mathbf{i} - \sqrt2\,t^2\,\mathbf{j} + 6\sqrt2\,t^2\,\mathbf{k}$; $0 \le t \le 1$

## Hint

Compute the speed and integrate.

## Solution

$\mathbf{r}' = \sqrt7\,\mathbf{i} - 2\sqrt2\,t\,\mathbf{j} + 12\sqrt2\,t\,\mathbf{k}$, so

$$\|\mathbf{r}'\| = \sqrt{7 + 8t^2 + 288t^2} = \sqrt{7 + 296t^2}.$$

$$L = \int_0^1\sqrt{7 + 296t^2}\,dt = \frac{\sqrt{303}}{2} + \frac{7}{4\sqrt{74}}\ln\frac{2\sqrt{74} + \sqrt{303}}{\sqrt7} \approx 9.227.$$