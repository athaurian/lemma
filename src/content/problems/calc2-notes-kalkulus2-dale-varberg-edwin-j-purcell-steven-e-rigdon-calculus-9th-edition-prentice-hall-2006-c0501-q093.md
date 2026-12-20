---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q093"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 53
question_label: "9.9 Exercise 53"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q093.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Statement depends on a printed figure on page 513"
---

## Problem

Use a Maclaurin polynomial to obtain the approximation $A \approx r^2t^3/12$ for the area of the shaded region in Figure 5. First express $A$ exactly, then approximate.

## Hint

The shaded region is the circular segment: sector of angle $t$ minus the isosceles triangle with sides $r$. Use $\sin t \approx t-\frac{t^3}{6}$.

## Solution

In Figure 5 the shaded region is bounded by a chord of a circle of radius $r$ and the arc that subtends the central angle $t$. Its area is the area of the sector minus the area of the isosceles triangle:

$$A=\frac{1}{2}r^2t-\frac{1}{2}r^2\sin t=\frac{r^2}{2}(t-\sin t).$$

The Maclaurin series of $\sin t$ gives $t-\sin t=\frac{t^3}{6}-\frac{t^5}{120}+\cdots$, so the third-order Maclaurin polynomial yields

$$A\approx\frac{r^2}{2}\cdot\frac{t^3}{6}=\frac{r^2t^3}{12}.$$
