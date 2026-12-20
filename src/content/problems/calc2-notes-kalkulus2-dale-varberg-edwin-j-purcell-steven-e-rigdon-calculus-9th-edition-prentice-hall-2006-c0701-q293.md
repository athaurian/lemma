---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q293"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 24
question_label: "14.1 Exercise 24"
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

Let $\mathbf{F}(x,y,z)$ be as in Problem 23. Show that if $\operatorname{div} \mathbf{F} = 0$ then $f(r) = cr^{-3}$, where $c$ is a constant.

## Hint

Compute $\operatorname{div}(f(r)\mathbf{r})$ and solve the resulting differential equation for $f$.

## Solution

With $\mathbf{F} = f(r)\mathbf{r}$,
$$\operatorname{div}\mathbf{F} = f\operatorname{div}\mathbf{r} + \operatorname{grad} f\cdot\mathbf{r} = 3f + \frac{f'(r)}{r}(\mathbf{r}\cdot\mathbf{r}) = 3f + r f'.$$
The condition $\operatorname{div}\mathbf{F} = 0$ gives $r f' = -3f$, that is $\dfrac{f'}{f} = -\dfrac{3}{r}$ wherever $f \neq 0$. Integrating, $\ln|f| = -3\ln r + \text{const}$, so $f(r) = cr^{-3}$ with $c$ a constant. (If $f$ vanishes at some radius, the uniqueness theorem for this linear ODE gives $f \equiv 0$ there, which is the case $c = 0$.)
