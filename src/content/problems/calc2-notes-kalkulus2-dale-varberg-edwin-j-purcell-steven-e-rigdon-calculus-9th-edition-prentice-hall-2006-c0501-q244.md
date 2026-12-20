---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q244"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps101"
question_number: 37
question_label: "10.1 Exercise 37"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q244.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

The focal chord that is perpendicular to the axis of a parabola is called the **latus rectum**. For the parabola $y^2 = 4px$ in Figure 11, let $F$ be the focus, $R$ be any point on the parabola to the left of the latus rectum, and $G$ be the intersection of the latus rectum with the line through $R$ parallel to the axis. Find $|FR| + |RG|$ and note that it is a constant.

## Hint

Use the focus-directrix property $|FR| = x_R + p$ and read $|RG|$ off the geometry of the latus rectum $x = p$.

## Solution

Let $R = (x_R, y_R)$ with $x_R < p$. The latus rectum is the chord through the focus perpendicular to the axis, so it lies on $x = p$. The line through $R$ parallel to the axis is horizontal, giving $G = (p, y_R)$ and
$$|RG| = p - x_R.$$
By the focus-directrix property, $|FR| = x_R + p$. Hence
$$|FR| + |RG| = (x_R + p) + (p - x_R) = 2p,$$
which is constant, independent of $R$.
