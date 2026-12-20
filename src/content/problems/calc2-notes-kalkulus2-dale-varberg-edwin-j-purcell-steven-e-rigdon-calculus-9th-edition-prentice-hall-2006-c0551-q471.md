---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q471"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 18
question_label: "11.5 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q471.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 596)"
rubric_files: []
has_diagram: false
---

## Problem

18. If $\mathbf{r}(t) = \sin 2t\,\mathbf{i} + \cosh t\,\mathbf{j}$ and $h(t) = \ln(3t - 2)$, find $D_t[h(t)\mathbf{r}(t)]$.

## Hint

Use the product rule $D_t[h\mathbf{r}] = h'\mathbf{r} + h\mathbf{r}'$.

## Solution

$\mathbf{r}'(t) = 2\cos 2t\,\mathbf{i} + \sinh t\,\mathbf{j}$ and $h'(t) = \dfrac{3}{3t - 2}$, so

$$D_t[h\mathbf{r}] = \frac{3}{3t-2}\left(\sin 2t\,\mathbf{i} + \cosh t\,\mathbf{j}\right) + \ln(3t - 2)\left(2\cos 2t\,\mathbf{i} + \sinh t\,\mathbf{j}\right).