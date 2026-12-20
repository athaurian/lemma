---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q238"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 77
question_label: "77"
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q238.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 33)"
rubric_files: []
has_diagram: false
---

## Problem

77. A wheel whose rim has equation $x^2+(y-6)^2=25$ is rotating rapidly in the counterclockwise direction. A speck of dirt on the rim came loose at the point $(3,2)$ and flew toward the wall $x=11$. About how high up on the wall did it hit? Hint: The speck of dirt flies off on a tangent so fast that the effects of gravity are negligible by the time it has hit the wall.

## Hint

The speck leaves along the tangent to the circle at $(3,2)$, perpendicular to the radius.

## Solution

The center of the wheel is $O=(0,6)$ and the radius is $5$. The radius vector to $P=(3,2)$ is $(3,-4)$, which has length $5$. The tangent direction is perpendicular to it, for example $(4,3)$.

The tangent line through $(3,2)$ is

$$y-2=\frac{3}{4}(x-3) \Rightarrow 3x-4y-1=0$$

At the wall $x=11$:

$$33-4y-1=0 \Rightarrow y=8$$

The speck hits the wall $8$ units above the floor (at the point $(11,8)$).
