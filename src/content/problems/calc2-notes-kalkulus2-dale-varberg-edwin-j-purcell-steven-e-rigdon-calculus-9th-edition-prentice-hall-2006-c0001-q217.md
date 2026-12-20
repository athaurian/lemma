---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q217"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 56
question_label: "56"
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q217.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 32)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source is a scanned page, so the figure is a monochrome raster crop of the original (no TikZ source exists)."
---

## Problem

56. A circle of radius $R$ is placed in the first quadrant as shown in Figure 18. What is the radius $r$ of the largest circle that can be placed between the original circle and the origin?

![Figure from the source page](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q217-fig1-fallback.png)

## Hint

The big circle has center $(R,R)$. The small circle has center $(r,r)$ and is externally tangent to the big one.

## Solution

The circle of radius $R$ in the first quadrant touches both axes, so its center is $(R,R)$. The largest circle between it and the origin has center $(r,r)$ and is externally tangent to the big circle, so the distance between the centers equals $R+r$:

$$\sqrt{(R-r)^2+(R-r)^2}=R+r \Longrightarrow \sqrt{2}(R-r)=R+r$$

Solve for $r$:

$$r(\sqrt{2}+1)=R(\sqrt{2}-1) \Longrightarrow r=R\,\frac{\sqrt{2}-1}{\sqrt{2}+1}=R(3-2\sqrt{2})\approx 0.172R$$
