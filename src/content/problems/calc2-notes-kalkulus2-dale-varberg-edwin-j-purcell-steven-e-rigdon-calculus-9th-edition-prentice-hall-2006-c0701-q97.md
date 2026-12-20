---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q97"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 23
question_label: "13.6 Exercise 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Assume that the region $S$ of Figure 10 lies in the plane $z=f(x,y)=ax+by+c$ and that $S$ is above the $xy$-plane. Show that the volume of the solid cylinder under $S$ is $A(S_{xy})f(\bar{x},\bar{y})$, where $(\bar{x},\bar{y})$ is the centroid of $S_{xy}$.

## Hint

The volume is $\iint_{S_{xy}}(ax+by+c)\,dA$. Use the definitions of area and centroid.

## Solution

The solid cylinder has base $S_{xy}$ and height $z=ax+by+c$ at $(x,y)$, so its volume is $$V = \iint_{S_{xy}}(ax+by+c)\,dA = a\iint_{S_{xy}}x\,dA + b\iint_{S_{xy}}y\,dA + c\iint_{S_{xy}}dA.$$ With $A=A(S_{xy})$ and $\bar{x}=\frac{1}{A}\iint x\,dA$, $\bar{y}=\frac{1}{A}\iint y\,dA$, $$V = A\left(a\bar{x}+b\bar{y}+c\right) = A(S_{xy})f(\bar{x},\bar{y}).$$
