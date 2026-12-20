---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q482"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 29
question_label: "11.5 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q482.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-30, find the velocity $\mathbf{v}$, acceleration $\mathbf{a}$, and speed $s$ at the indicated time $t = t_1$.

29. $\mathbf{r}(t) = t\sin \pi t\,\mathbf{i} + t\cos \pi t\,\mathbf{j} + e^{-t}\mathbf{k}$; $t_1 = 2$

## Hint

Differentiate componentwise.

## Solution

$$\mathbf{v}(t) = (\sin \pi t + \pi t\cos \pi t)\mathbf{i} + (\cos \pi t - \pi t\sin \pi t)\mathbf{j} - e^{-t}\mathbf{k},$$

$$\mathbf{a}(t) = (2\pi\cos \pi t - \pi^2 t\sin \pi t)\mathbf{i} + (-2\pi\sin \pi t - \pi^2 t\cos \pi t)\mathbf{j} + e^{-t}\mathbf{k}.$$

At $t = 2$ (using $\sin 2\pi = 0$, $\cos 2\pi = 1$):

$$\mathbf{v}(2) = 2\pi\mathbf{i} + \mathbf{j} - e^{-2}\mathbf{k}, \qquad \mathbf{a}(2) = 2\pi\mathbf{i} - 2\pi^2\mathbf{j} + e^{-2}\mathbf{k},$$

$$s(2) = \sqrt{4\pi^2 + 1 + e^{-4}}.