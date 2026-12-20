---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q302"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 302
question_label: "13.1 Exercise 30"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f(x,y)=1$ if both $x$ and $y$ are rational numbers, and let $f(x,y)=0$ otherwise. Show that $f(x,y)$ is not integrable over the rectangle $R$ in Figure 8.

## Hint

Every subrectangle of a partition contains both rational and irrational points.

## Solution

Take any partition of $R$ into subrectangles. Each subrectangle contains points with both coordinates rational, where $f=1$, and points with at least one irrational coordinate, where $f=0$. Hence on every subrectangle the supremum of $f$ is $1$ and the infimum is $0$, so the upper sum is the total area $A(R)=12$ and the lower sum is $0$, for every partition.

The upper integral is $12$ and the lower integral is $0$, so they differ and $f$ is not integrable on $R$ (in the Riemann sense).
