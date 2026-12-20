---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q291"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 22
question_label: "14.1 Exercise 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 743)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\mathbf{F}(x,y,z) = c\mathbf{r}/\|\mathbf{r}\|^{m}$, $c \neq 0$, $m \neq 3$. Show in contrast to Problem 21 that $\operatorname{div} \mathbf{F} \neq 0$, though $\operatorname{curl} \mathbf{F} = \mathbf{0}$.

## Hint

Write $\mathbf{F} = c r^{1-m}\mathbf{r}$ with $r = \|\mathbf{r}\|$ and use $\operatorname{div}(g(r)\mathbf{r}) = 3g + r g'$.

## Solution

Let $r = \|\mathbf{r}\|$, so $\mathbf{F} = c r^{-m}\mathbf{r}$.

For a radial field $g(r)\mathbf{r}$ with $g = cr^{-m}$,
$$\operatorname{div}(g\mathbf{r}) = g\operatorname{div}\mathbf{r} + \operatorname{grad} g \cdot \mathbf{r} = 3g + (g'(r)\tfrac{\mathbf{r}}{r})\cdot\mathbf{r} = 3g + r g'.$$
With $g = cr^{-m}$ and $g' = -mcr^{-m-1}$,
$$\operatorname{div}\mathbf{F} = 3cr^{-m} - mcr^{-m} = c(3-m)r^{-m}.$$
Since $c \neq 0$, $m \neq 3$, and $r > 0$, this is nonzero.

For the curl, $\mathbf{F} = \operatorname{grad}\varphi$ with $\varphi = \dfrac{c}{2-m}r^{2-m}$ when $m \neq 2$ (and $\varphi = c\ln r$ when $m = 2$). Because $\operatorname{grad}\varphi = c r^{-m}\mathbf{r} = \mathbf{F}$, Problem 20(b) gives $\operatorname{curl}\mathbf{F} = \mathbf{0}$.
