---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q480"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 27
question_label: "11.5 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q480.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 596)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-30, find the velocity $\mathbf{v}$, acceleration $\mathbf{a}$, and speed $s$ at the indicated time $t = t_1$.

27. $\mathbf{r}(t) = \tan t\,\mathbf{i} + 3e^t\,\mathbf{j} + \cos 4t\,\mathbf{k}$; $t_1 = \frac{\pi}{4}$

## Hint

Differentiate componentwise.

## Solution

$$\mathbf{v}(t) = \sec^2 t\,\mathbf{i} + 3e^t\,\mathbf{j} - 4\sin 4t\,\mathbf{k}, \qquad \mathbf{a}(t) = 2\sec^2 t\tan t\,\mathbf{i} + 3e^t\,\mathbf{j} - 16\cos 4t\,\mathbf{k}.$$

At $t = \pi/4$: $\sec^2 t = 2$, $\tan t = 1$, $\sin\pi = 0$, $\cos\pi = -1$, so

$$\mathbf{v}(\pi/4) = 2\mathbf{i} + 3e^{\pi/4}\mathbf{j}, \qquad \mathbf{a}(\pi/4) = 4\mathbf{i} + 3e^{\pi/4}\mathbf{j} + 16\mathbf{k},$$

$$s(\pi/4) = \sqrt{4 + 9e^{\pi/2}}.