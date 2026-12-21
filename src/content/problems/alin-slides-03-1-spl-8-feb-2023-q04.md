---
id: "alin-slides-03-1-spl-8-feb-2023-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 4
question_label: "Contoh (slide 16)"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

Contoh. Tentukan penyelesaian SPL
$$\begin{aligned} x + y &= 3 \\ 2x + 2y &= 6 \end{aligned}$$

## Hint

Compare the two equations. If one is a nonzero scalar times the other, both describe the same line.

## Solution

The second equation is twice the first:
$$2x + 2y = 6 \iff 2(x + y) = 6 \iff x + y = 3.$$

So the two equations carry the same information and the two lines coincide. Every pair with $x + y = 3$ is a solution:
$$(x, y) = (t, 3 - t), \qquad t \in \mathbb{R}.$$

The system is consistent, and its solution set is the line $x + y = 3$ with one free parameter $t$. It is not the case that a solution is unique, and the system is not inconsistent.
