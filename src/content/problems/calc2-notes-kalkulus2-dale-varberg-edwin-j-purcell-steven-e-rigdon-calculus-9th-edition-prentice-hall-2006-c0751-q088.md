---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q088"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 27
question_label: "14.5 Exercise 27"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q088.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 773)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the magnitude of the cross product $\|\mathbf{r}_u(u, v) \times \mathbf{r}_v(u, v)\|$ in Example 9 is equal to $25|\sin v|$.

## Hint

Example 9 parametrizes the sphere of radius $5$: $\mathbf{r} = 5\sin v\cos u\,\mathbf{i} + 5\sin v\sin u\,\mathbf{j} + 5\cos v\,\mathbf{k}$.

## Solution

With $\mathbf{r}(u, v) = 5\sin v\cos u\,\mathbf{i} + 5\sin v\sin u\,\mathbf{j} + 5\cos v\,\mathbf{k}$,
$$\mathbf{r}_u = -5\sin v\sin u\,\mathbf{i} + 5\sin v\cos u\,\mathbf{j}, \qquad \mathbf{r}_v = 5\cos v\cos u\,\mathbf{i} + 5\cos v\sin u\,\mathbf{j} - 5\sin v\,\mathbf{k}.$$
The cross product is $25\sin v$ times the unit normal $(\sin v\cos u, \sin v\sin u, \cos v)$, so
$$\|\mathbf{r}_u \times \mathbf{r}_v\| = 25|\sin v|.$$
The absolute value is needed because $\sin v$ is negative for $\pi < v < 2\pi$.
