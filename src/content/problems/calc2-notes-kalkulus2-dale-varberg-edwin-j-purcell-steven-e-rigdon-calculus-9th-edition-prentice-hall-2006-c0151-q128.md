---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q128
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 42
question_label: '42'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Show that the tangent lines to the curves $y^2=4x^3$ and $2x^2+3y^2=14$ at $(1,2)$ are perpendicular to each other. *Hint:* Use implicit differentiation.

## Hint

Find the slope of each curve at $(1,2)$ by implicit differentiation, then show the two slopes multiply to $-1$.

## Solution

First check that $(1,2)$ lies on both curves: $2^2=4\cdot 1^3$ and $2\cdot 1^2+3\cdot 2^2=2+12=14$. Both hold.

**First curve** $y^2=4x^3$. Differentiate: $2yy'=12x^2$, so

$$y'=\frac{6x^2}{y},\qquad y'(1,2)=\frac{6}{2}=3 .$$

**Second curve** $2x^2+3y^2=14$. Differentiate: $4x+6yy'=0$, so

$$y'=-\frac{2x}{3y},\qquad y'(1,2)=-\frac{2}{6}=-\frac{1}{3}.$$

The product of the slopes is

$$3\cdot\left(-\frac{1}{3}\right)=-1,$$

so the tangent lines are perpendicular. $\blacksquare$
