---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q127"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 127
question_label: "12.8 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q127.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

27. Convince yourself that the maximum and minimum values of a linear function $f(x,y)=ax+by+c$ over a closed polygonal set (i.e., a polygon and its interior) will always occur at a vertex of the polygon. Then use this fact to find each of the following:

(a) maximum value of $2x+3y+4$ on the closed polygon with vertices $(-1,2)$, $(0,1)$, $(1,0)$, $(-3,0)$, and $(0,-4)$

(b) minimum value of $-3x+2y+1$ on the closed polygon with vertices $(-3,0)$, $(0,5)$, $(2,3)$, $(4,0)$, and $(1,-4)$

## Hint

An interior extreme point of $f=ax+by+c$ would need $a=b=0$. Along an edge $f$ is linear in one parameter, so its extrema are at the endpoints of the edge, that is at vertices. Evaluate at each vertex.

## Solution

If $(a,b)\ne(0,0)$, then $\nabla f=(a,b)$ is never zero, so there is no interior critical point. On each edge, $f$ restricted to the segment is a linear function of one parameter, whose extrema occur at the endpoints. Hence it suffices to compare the values at the vertices.

(a) $f(x,y)=2x+3y+4$:

| vertex | $(-1,2)$ | $(0,1)$ | $(1,0)$ | $(-3,0)$ | $(0,-4)$ |
| --- | --- | --- | --- | --- | --- |
| value | $8$ | $7$ | $6$ | $-2$ | $-8$ |

The **maximum is $8$**, at $(-1,2)$. The minimum on this polygon is $-8$ at $(0,-4)$.

(b) $g(x,y)=-3x+2y+1$:

| vertex | $(-3,0)$ | $(0,5)$ | $(2,3)$ | $(4,0)$ | $(1,-4)$ |
| --- | --- | --- | --- | --- | --- |
| value | $10$ | $11$ | $1$ | $-11$ | $-10$ |

The **minimum is $-11$**, at $(4,0)$. The maximum on this polygon is $11$ at $(0,5)$.
