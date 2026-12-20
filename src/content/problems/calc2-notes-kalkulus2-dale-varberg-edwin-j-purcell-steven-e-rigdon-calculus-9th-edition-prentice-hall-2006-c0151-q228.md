---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q228
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Sketch the graph of a continuous function $f$ on $[0, 6]$ that satisfies all the stated conditions.

$$f(0) = f(3) = 3; \quad f(2) = 4; \quad f(4) = 2; \quad f(6) = 0; \quad f'(x) > 0 \text{ on } (0,2); \quad f'(x) < 0 \text{ on } (2,4) \cup (4,5); \quad f'(2) = f'(4) = 0; \quad f'(x) = -1 \text{ on } (5,6); \quad f''(x) < 0 \text{ on } (0,3) \cup (4,5); \quad f''(x) > 0 \text{ on } (3,4)$$

## Hint

On $(5,6)$ the graph is a straight line of slope $-1$; it must join the rest at $(5,1)$ and end at $(6,0)$.

## Solution

Plot the points $(0,3)$, $(2,4)$, $(3,3)$, $(4,2)$, $(6,0)$.

- $f' > 0$ on $(0,2)$, then $f' < 0$ after $x=2$: $(2,4)$ is a local maximum.
- At $x=4$ the slope vanishes but stays negative on both sides: $(4,2)$ is a horizontal inflection.
- On $(5,6)$ the slope is constantly $-1$, so that piece is a straight segment. Since $f(6)=0$, the segment must start at $(5,1)$.
- Concavity: down on $(0,3)$, up on $(3,4)$, down on $(4,5)$.

Sketch: from $(0,3)$ the curve rises, bending downward, to the peak $(2,4)$; it falls to $(3,3)$ (inflection: concavity turns up), continues down through the flat point $(4,2)$ (inflection: back to concave down), reaches $(5,1)$, and then continues as the straight line of slope $-1$ to $(6,0)$.
