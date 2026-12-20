---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 39 / book p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the system of equations
$$\begin{aligned} ax + by &= 0 \\ cx + dy &= 0 \\ ex + fy &= 0 \end{aligned}$$
Discuss the relative positions of the lines $ax + by = 0$, $cx + dy = 0$, and $ex + fy = 0$ when the system has only the trivial solution and when it has nontrivial solutions.

## Hint

Each equation is a line through the origin. A nontrivial solution is a nonzero point shared by all three lines.

## Solution

Every line $ax + by = 0$ passes through the origin, so the trivial solution is always a common point.

- Only the trivial solution: no nonzero point lies on all three lines. Since two distinct lines through the origin meet only at the origin, the three lines have no common direction, i.e. they are three distinct lines through the origin (any two of them may coincide only if the third is different - in every case not all three coincide).
- Nontrivial solutions: there is a nonzero point $(x_0, y_0)$ on all three lines. A line through the origin containing one nonzero point is determined by it, so all three lines are the same line: they coincide.

In short, the system has nontrivial solutions exactly when the three lines coincide, and only the trivial solution otherwise.