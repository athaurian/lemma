---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q470"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 17
question_label: "11.5 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q470.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 596)"
rubric_files: []
has_diagram: false
---

## Problem

17. If $\mathbf{r}(t) = \sqrt{t - 1}\,\mathbf{i} + \ln(2t^2)\,\mathbf{j}$ and $h(t) = e^{-3t}$, find $D_t[h(t)\mathbf{r}(t)]$.

## Hint

Use the product rule $D_t[h\mathbf{r}] = h'\mathbf{r} + h\mathbf{r}'$.

## Solution

$\mathbf{r}'(t) = \dfrac{1}{2\sqrt{t-1}}\mathbf{i} + \dfrac{2}{t}\mathbf{j}$ and $h'(t) = -3e^{-3t}$, so

$$D_t[h\mathbf{r}] = e^{-3t}\left[-3\sqrt{t-1} + \frac{1}{2\sqrt{t-1}}\right]\mathbf{i} + e^{-3t}\left[-3\ln(2t^2) + \frac{2}{t}\right]\mathbf{j}.