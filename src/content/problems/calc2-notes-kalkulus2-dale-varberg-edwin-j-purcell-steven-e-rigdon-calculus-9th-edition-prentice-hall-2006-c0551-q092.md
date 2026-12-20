---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q092"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps106"
question_number: 55
question_label: "10.6 Exercise 55"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 555)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Exercise 55 graph matching: exact panel pairing uncertain at the printed resolution, symmetry data recorded instead."
---

## Problem

55. The following polar equations are represented by six graphs in Figure 12. Match each graph with its equation.

(a) $r = \sin 3\theta + \sin^2 2\theta$ (b) $r = \cos 2\theta + \cos^2 4\theta$ (c) $r = \sin 4\theta + \sin^2 5\theta$

(d) $r = \cos 2\theta + \cos^2 3\theta$ (e) $r = \cos 4\theta + \cos^2 4\theta$ (f) $r = \sin 4\theta + \sin^2 4\theta$

## Hint

Compute $r(0)$ and test each equation for symmetry about the polar axis and the line $\theta = \pi/2$.

## Solution

At $\theta = 0$: (a) $0$, (b) $2$, (c) $0$, (d) $2$, (e) $2$, (f) $0$.

Symmetries: (b), (d), (e) are unchanged under $\theta \mapsto -\theta$ (polar-axis symmetry). (a) is unchanged under $\theta \mapsto \pi - \theta$ ($y$-axis symmetry), since $\sin(3(\pi - \theta)) = \sin 3\theta$ and $\sin^2(2(\pi - \theta)) = \sin^2 2\theta$. (c) and (f) satisfy $r(\theta + \pi) = r(\theta)$ (symmetry about the pole).

The graphs with a petal on the positive $x$-axis reaching $r = 2$ are those of (b), (d), (e), and the graphs with $r = 0$ at $\theta = 0$ are (a), (c), (f). Among the latter, the $y$-axis symmetric one is (a) and the pole-symmetric ones are (c) and (f), with $r(\pi/2) = 1$ for (c) and $r(\pi/2) = 0$ for (f). The printed panels are small, so the exact pairing of the remaining panels is uncertain.
