---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q487"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 34
question_label: "11.5 Exercise 34"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q487.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-38, find the length of the curve with the given vector equation.

34. $\mathbf{r}(t) = t\cos t\,\mathbf{i} + t\sin t\,\mathbf{j} + \sqrt2\,t\,\mathbf{k}$; $0 \le t \le 2$

## Hint

The speed simplifies to $\sqrt{t^2 + 3}$.

## Solution

$\mathbf{r}' = (\cos t - t\sin t)\mathbf{i} + (\sin t + t\cos t)\mathbf{j} + \sqrt2\,\mathbf{k}$, so

$$\|\mathbf{r}'\|^2 = (\cos t - t\sin t)^2 + (\sin t + t\cos t)^2 + 2 = 1 + t^2 + 2 = t^2 + 3.$$

$$L = \int_0^2\sqrt{t^2 + 3}\,dt = \left[\frac{t}{2}\sqrt{t^2+3} + \frac32\ln\left(t + \sqrt{t^2+3}\right)\right]_0^2 = \sqrt7 + \frac32\ln\frac{2 + \sqrt7}{\sqrt3}.$$