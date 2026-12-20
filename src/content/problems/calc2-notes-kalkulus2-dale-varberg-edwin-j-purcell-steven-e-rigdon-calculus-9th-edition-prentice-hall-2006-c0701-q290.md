---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q290"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 21
question_label: "14.1 Exercise 21"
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

Let $\mathbf{F}(x,y,z) = c\mathbf{r}/\|\mathbf{r}\|^{3}$ be an inverse square law field (see Examples 3 and 4). Show that $\operatorname{curl} \mathbf{F} = \mathbf{0}$ and $\operatorname{div} \mathbf{F} = 0$.

Hint: Use Problem 20 with $f = -c/\|\mathbf{r}\|$.

## Hint

With $r = \|\mathbf{r}\|$ and $f = -c/r$, compute $\operatorname{grad} f$ and recognize $\mathbf{F}$.

## Solution

Let $r = \|\mathbf{r}\| = \sqrt{x^2+y^2+z^2}$ and $f = -c/r$. Since $\operatorname{grad} r = \mathbf{r}/r$,
$$\operatorname{grad} f = -c\operatorname{grad}(r^{-1}) = -c\left(-\frac{\mathbf{r}}{r^{3}}\right) = \frac{c\mathbf{r}}{r^{3}} = \mathbf{F}.$$
By Problem 20(b), $\operatorname{curl}\mathbf{F} = \operatorname{curl}(\operatorname{grad} f) = \mathbf{0}$.

For the divergence, $\operatorname{div}\mathbf{F} = \operatorname{div}(\operatorname{grad} f) = \nabla^2 f$. Now $f_{xx} = -c\,\partial_x(-x r^{-3}) = -c(-r^{-3} + 3x^2 r^{-5})$, and likewise for $y$ and $z$. Adding,
$$\nabla^2 f = -c\left(-3r^{-3} + 3(x^2+y^2+z^2)r^{-5}\right) = -c\left(-3r^{-3} + 3r^{2}r^{-5}\right) = 0$$
for $r \neq 0$. Hence $\operatorname{div}\mathbf{F} = 0$.
