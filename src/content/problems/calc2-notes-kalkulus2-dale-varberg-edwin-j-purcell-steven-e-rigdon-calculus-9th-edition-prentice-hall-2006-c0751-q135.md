---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q135"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 18
question_label: "14.7 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

A central force is one of the form $\mathbf{F} = f(\|\mathbf{r}\|)\mathbf{r}$, where $f$ has a continuous derivative (except possibly at $\|\mathbf{r}\| = 0$). Show that the work done by such a force in moving an object around a closed path that misses the origin is $0$.

## Hint

Show that $\mathbf{F}$ is the gradient of a function of $\rho = \|\mathbf{r}\|$.

## Solution

Let $\rho = \|\mathbf{r}\|$ and define $H(\rho) = \int \rho f(\rho)\,d\rho$. Then
$$\nabla H(\rho) = H'(\rho)\frac{\mathbf{r}}{\rho} = \rho f(\rho)\frac{\mathbf{r}}{\rho} = f(\rho)\mathbf{r} = \mathbf{F}.$$
So $\mathbf{F}$ is conservative on any region avoiding the origin, and the work around a closed path is $0$.
