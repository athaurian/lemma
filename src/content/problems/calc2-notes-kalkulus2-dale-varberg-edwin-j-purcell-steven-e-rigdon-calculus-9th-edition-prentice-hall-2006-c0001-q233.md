---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q233"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 72
question_label: "72"
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 33)"
rubric_files: []
has_diagram: false
---

## Problem

72. Suppose that $(a,b)$ is on the circle $x^2+y^2=r^2$. Show that the line $ax+by=r^2$ is tangent to the circle at $(a,b)$.

## Hint

Check that $(a,b)$ is on the line, then show the distance from the center $(0,0)$ to the line equals the radius, or compare the line's normal with the radius vector.

## Solution

Since $a^2+b^2=r^2$, substituting $(a,b)$ into $ax+by=r^2$ gives $a^2+b^2=r^2$, so $(a,b)$ lies on the line.

The distance from the center $(0,0)$ of the circle to the line $ax+by-r^2=0$ is

$$\frac{|a\cdot 0+b\cdot 0-r^2|}{\sqrt{a^2+b^2}}=\frac{r^2}{r}=r$$

A line at distance $r$ from the center of a circle of radius $r$ is tangent to it. Alternatively, the radius vector to $(a,b)$ is $(a,b)$, which is parallel to the normal vector $(a,b)$ of the line, so the radius is perpendicular to the line at $(a,b)$. Hence the line is tangent at $(a,b)$.
