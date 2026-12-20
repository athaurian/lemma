---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q222"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 61
question_label: "61"
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q222.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 32)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source is a scanned page, so the figure is a monochrome raster crop of the original (no TikZ source exists)."
---

## Problem

61. A belt fits around the three circles $x^2+y^2=4$, $(x-8)^2+y^2=4$, and $(x-6)^2+(y-8)^2=4$, as shown in Figure 20. Find the length of this belt.

![Figure from the source page](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q222-fig1-fallback.png)

## Hint

The straight parts of the belt have the same lengths as the sides of the triangle formed by the centers. The arcs add up to a full circle.

## Solution

The circles all have radius $r=2$ and centers $A=(0,0)$, $B=(8,0)$, $C=(6,8)$.

The straight parts of the belt are parallel to the sides of triangle $ABC$ and have the same lengths:

$$AB=8,\qquad BC=\sqrt{(6-8)^2+8^2}=\sqrt{68}=2\sqrt{17},\qquad CA=\sqrt{6^2+8^2}=10$$

The belt touches the circles along three arcs. The angles between consecutive sides of the belt turn through the exterior angles of the triangle, which sum to $360^\circ$, so the three arcs together form one complete circle of length $2\pi r=4\pi$.

$$L=8+2\sqrt{17}+10+4\pi=18+2\sqrt{17}+4\pi\approx 38.81$$
