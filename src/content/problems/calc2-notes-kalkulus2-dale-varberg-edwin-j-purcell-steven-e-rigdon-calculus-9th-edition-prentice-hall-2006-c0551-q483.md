---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q483"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 30
question_label: "11.5 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q483.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-30, find the velocity $\mathbf{v}$, acceleration $\mathbf{a}$, and speed $s$ at the indicated time $t = t_1$.

30. $\mathbf{r}(t) = \ln t\,\mathbf{i} + \ln t^2\,\mathbf{j} + \ln t^3\,\mathbf{k}$; $t_1 = 2$

## Hint

Write $\mathbf{r}(t) = \ln t\,(\mathbf{i} + 2\mathbf{j} + 3\mathbf{k})$ and differentiate.

## Solution

$\ln t^2 = 2\ln t$ and $\ln t^3 = 3\ln t$, so

$$\mathbf{r}(t) = \ln t\,(\mathbf{i} + 2\mathbf{j} + 3\mathbf{k}), \qquad \mathbf{v}(t) = \frac1t(\mathbf{i} + 2\mathbf{j} + 3\mathbf{k}), \qquad \mathbf{a}(t) = -\frac{1}{t^2}(\mathbf{i} + 2\mathbf{j} + 3\mathbf{k}).$$

At $t = 2$:

$$\mathbf{v}(2) = \frac12(\mathbf{i} + 2\mathbf{j} + 3\mathbf{k}), \qquad \mathbf{a}(2) = -\frac14(\mathbf{i} + 2\mathbf{j} + 3\mathbf{k}), \qquad s(2) = \frac{\sqrt{14}}{2}.