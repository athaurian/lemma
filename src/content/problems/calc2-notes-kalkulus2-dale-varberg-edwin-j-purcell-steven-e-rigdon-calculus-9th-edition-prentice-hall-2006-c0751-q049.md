---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q049"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 18
question_label: "14.4 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

Use Green's Theorem to prove the plane case of Theorem 14.3D; that is, show that $\partial N/\partial x = \partial M/\partial y$ implies that $\oint_C M\,dx + N\,dy = 0$, which implies that $\mathbf{F} = M\mathbf{i} + N\mathbf{j}$ is conservative.

## Hint

Apply Green's Theorem to any closed curve bounding a region where the field is defined, then use Theorem C.

## Solution

Suppose $\partial N/\partial x = \partial M/\partial y$ on a simply connected region $D$. Let $C$ be any closed curve in $D$ bounding a region $S$. Green's Theorem gives
$$\oint_C M\,dx + N\,dy = \iint_S \left(\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y}\right)dA = \iint_S 0\,dA = 0.$$
Thus the line integral vanishes around every closed path. By Theorem C, Condition (3) implies Condition (2), the integral is independent of path, and $\mathbf{F} = M\mathbf{i} + N\mathbf{j}$ is conservative on $D$.
