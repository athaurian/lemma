---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q319"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps112"
question_number: 29
question_label: "11.2 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 574)"
rubric_files: []
has_diagram: false
---

## Problem

29. Let $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n$ be the edges of a polygon arranged in cyclic order as shown for the case $n = 7$ in Figure 19. Show that $\mathbf{v}_1 + \mathbf{v}_2 + \cdots + \mathbf{v}_n = \mathbf{0}$.

## Hint

Each edge is the difference of consecutive vertex position vectors.

## Solution

Let the vertices of the polygon have position vectors $\mathbf{P}_1, \ldots, \mathbf{P}_n$ in order, so $\mathbf{v}_k = \mathbf{P}_{k+1} - \mathbf{P}_k$ for $k = 1, \ldots, n-1$ and $\mathbf{v}_n = \mathbf{P}_1 - \mathbf{P}_n$. Summing,

$$\mathbf{v}_1 + \cdots + \mathbf{v}_n = (\mathbf{P}_2 - \mathbf{P}_1) + (\mathbf{P}_3 - \mathbf{P}_2) + \cdots + (\mathbf{P}_1 - \mathbf{P}_n) = \mathbf{0},$$

since every $\mathbf{P}_k$ appears once with each sign.
