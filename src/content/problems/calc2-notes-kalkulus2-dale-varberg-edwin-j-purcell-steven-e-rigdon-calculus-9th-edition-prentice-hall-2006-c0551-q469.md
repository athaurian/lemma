---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q469"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 16
question_label: "11.5 Exercise 16"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 596)"
rubric_files: []
has_diagram: false
---

## Problem

16. If $\mathbf{r}(t) = \sin 3t\,\mathbf{i} - \cos 3t\,\mathbf{j}$, find $D_t[\mathbf{r}(t)\cdot\mathbf{r}'(t)]$.

## Hint

Use $D_t[\mathbf{r}\cdot\mathbf{r}'] = |\mathbf{r}'|^2 + \mathbf{r}\cdot\mathbf{r}''$, and note $\|\mathbf{r}\| = 1$.

## Solution

$\mathbf{r}' = 3\cos 3t\,\mathbf{i} + 3\sin 3t\,\mathbf{j}$, $\mathbf{r}'' = -9\sin 3t\,\mathbf{i} + 9\cos 3t\,\mathbf{j}$.

$$|\mathbf{r}'|^2 = 9, \qquad \mathbf{r}\cdot\mathbf{r}'' = -9\sin^2 3t - 9\cos^2 3t = -9.$$

So $D_t[\mathbf{r}\cdot\mathbf{r}'] = 9 - 9 = 0$. This is expected because $\|\mathbf{r}\| = 1$, so $\mathbf{r}\cdot\mathbf{r}' = 0$ identically.
