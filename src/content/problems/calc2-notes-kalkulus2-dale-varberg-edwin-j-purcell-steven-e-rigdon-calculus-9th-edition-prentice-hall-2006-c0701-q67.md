---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q67"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 28
question_label: "13.5 Exercise 28"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Parallel Axis Theorem** Consider a lamina $S$ of mass $m$ together with parallel lines $L$ and $L'$ in the plane of $S$, the line $L$ passing through the center of mass of $S$. Show that if $I$ and $I'$ are the moments of inertia of $S$ about $L$ and $L'$, respectively, then $I'=I+d^2m$, where $d$ is the distance between $L$ and $L'$. Hint: Assume that $S$ lies in the $xy$-plane, $L$ is the $y$-axis, and $L'$ is the line $x=-d$.

## Hint

Write $I'=\iint (x+d)^2\delta\,dA$ and expand the square, using that $L$ passes through the center of mass.

## Solution

Put $L$ on the $y$-axis and $L'$ on the line $x=-d$, with density $\delta(x,y)$. Then $$I'=\iint_S (x+d)^2\delta\,dA = \iint_S x^2\delta\,dA + 2d\iint_S x\delta\,dA + d^2\iint_S \delta\,dA.$$ The first term is $I$. The middle term vanishes because $L$ passes through the center of mass, so $\iint_S x\delta\,dA = m\bar{x} = 0$. The last term is $d^2m$. Hence $I'=I+d^2m$.
