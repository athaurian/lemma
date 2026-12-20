---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q168"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q168.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 31)"
rubric_files: []
has_diagram: false
---

## Problem

7. The points $(3,-1)$ and $(3,3)$ are two vertices of a square. Give three other pairs of possible vertices.

## Hint

The two given points can be either adjacent corners (a side of length 4) or opposite corners (a diagonal of length 4). Treat both cases.

## Solution

The two given points $P=(3,-1)$ and $Q=(3,3)$ are 4 units apart, so either they are adjacent corners or they are opposite corners.

**Case 1: $PQ$ is a side.** The square has side $4$ and extends either to the right or to the left of the vertical segment $PQ$:
- to the right: $(7,-1)$ and $(7,3)$
- to the left: $(-1,-1)$ and $(-1,3)$

**Case 2: $PQ$ is a diagonal.** The center is the midpoint $(3,1)$. The other diagonal is horizontal, of length $4$, with endpoints $(1,1)$ and $(5,1)$.

So three other pairs of vertices are:
$$(-1,-1),\,(-1,3)\qquad (7,-1),\,(7,3)\qquad (1,1),\,(5,1)$$
