---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q481"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 28
question_label: "11.5 Exercise 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q481.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 596)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-30, find the velocity $\mathbf{v}$, acceleration $\mathbf{a}$, and speed $s$ at the indicated time $t = t_1$.

28. $\mathbf{r}(t) = \left(\int_1^t e^x\,dx\right)\mathbf{i} + \left(\int_\pi^t \sin\theta\,d\theta\right)\mathbf{j} + t^{2/3}\mathbf{k}$; $t_1 = 2$

## Hint

Use the Fundamental Theorem of Calculus to differentiate the integrals.

## Solution

$$\mathbf{v}(t) = e^t\mathbf{i} + \sin t\,\mathbf{j} + \frac23 t^{-1/3}\mathbf{k}, \qquad \mathbf{a}(t) = e^t\mathbf{i} + \cos t\,\mathbf{j} - \frac29 t^{-4/3}\mathbf{k}.$$

At $t = 2$:

$$\mathbf{v}(2) = e^2\mathbf{i} + \sin 2\,\mathbf{j} + \frac{2}{3\cdot 2^{1/3}}\mathbf{k}, \qquad \mathbf{a}(2) = e^2\mathbf{i} + \cos 2\,\mathbf{j} - \frac{2}{9\cdot 2^{4/3}}\mathbf{k},$$

$$s(2) = \sqrt{e^4 + \sin^2 2 + \frac49\cdot 2^{-2/3}}.