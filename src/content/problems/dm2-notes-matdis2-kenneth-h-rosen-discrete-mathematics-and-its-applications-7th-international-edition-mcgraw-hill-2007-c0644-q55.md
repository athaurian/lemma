---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q55"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 55
question_label: "9.6 #55"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

55. Show that the poset $(\mathbf{Z}, \preceq)$, where $x \prec y$ if and only if $|x| < |y|$ is well-founded but is not a totally ordered set.

## Hint

A descending chain would give a descending chain of nonnegative integers. For the total-order failure, find two integers of equal absolute value.

## Solution

Well-founded: if $x_1 \succ x_2 \succ \cdots$ were an infinite strictly descending sequence, then $|x_1| > |x_2| > \cdots$ would be an infinite strictly descending sequence of nonnegative integers, which is impossible.

Not totally ordered: $-1$ and $1$ satisfy $|-1| = |1|$, so neither $-1 \prec 1$ nor $1 \prec -1$ holds (and $-1 \neq 1$).
