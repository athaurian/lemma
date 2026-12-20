---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q223"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 62
question_label: "62"
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 33)"
rubric_files: []
references:
  - kind: problem
    label: "Problem 50"
    id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q211
  - kind: problem
    label: "Problem 61"
    id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q222
has_diagram: false
---

## Problem

62. Study Problems 50 and 61. Consider a set of nonintersecting circles of radius $r$ with centers at the vertices of a convex $n$-sided polygon having sides of lengths $d_1, d_2, \ldots, d_n$. How long is the belt that fits around these circles (in the manner of Figure 20)?

## Hint

Split the belt into the straight parts and the arcs. The straight parts match the sides of the polygon and the arcs fill one full circle.

## Solution

Let the polygon have vertices $V_1,\ldots,V_n$ with $|V_iV_{i+1}|=d_i$.

**Straight parts.** Each straight piece of the belt is parallel to one side of the polygon and joins the tangent points of two neighboring circles. Because every circle has the same radius $r$, translating the belt inward by $r$ gives exactly the polygon, so each straight piece has length $d_i$.

**Arcs.** At vertex $V_i$ the belt turns through the exterior angle $\theta_i$ of the polygon. The exterior angles of a convex polygon satisfy $\theta_1+\cdots+\theta_n=2\pi$, so the arcs of the belt add up to a complete circle of radius $r$, that is $2\pi r$.

Therefore

$$L=d_1+d_2+\cdots+d_n+2\pi r$$

For Problem 61 this gives $8+2\sqrt{17}+10+4\pi$, as computed there.
