---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q485"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 32
question_label: "11.5 Exercise 32"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

32. Prove that $\|\mathbf{r}(t)\|$ is constant if and only if $\mathbf{r}(t)\cdot\mathbf{r}'(t) = \mathbf{0}$.

## Hint

Differentiate $\|\mathbf{r}\|^2 = \mathbf{r}\cdot\mathbf{r}$.

## Solution

$$\frac{d}{dt}\|\mathbf{r}\|^2 = \frac{d}{dt}(\mathbf{r}\cdot\mathbf{r}) = 2\,\mathbf{r}\cdot\mathbf{r}'.$$

If $\|\mathbf{r}\|$ is constant, the left side is $0$, so $\mathbf{r}\cdot\mathbf{r}' = 0$. Conversely, if $\mathbf{r}\cdot\mathbf{r}' = 0$ then $\frac{d}{dt}\|\mathbf{r}\|^2 = 0$ on the interval, so $\|\mathbf{r}\|^2$ and hence $\|\mathbf{r}\|$ is constant.
