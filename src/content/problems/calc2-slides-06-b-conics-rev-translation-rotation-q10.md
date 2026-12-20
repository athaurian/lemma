---
id: "calc2-slides-06-b-conics-rev-translation-rotation-q10"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-b Conics - Rev Translation Rotation"
paper_slug: "calc2-slides-06-b-conics-rev-translation-rotation"
question_number: 10
question_label: "Example 5"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-b-conics-rev-translation-rotation-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/4. Irisan Kerucut/06-b-Conics - Rev Translation Rotation.pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, leaving academic_year and term Unknown."
  - "The source slide is an image-only page, so the statement was read from a rendered page."
---

## Problem

Use a translation to simplify

$$
4x^{2} - y^{2} - 8x - 6y - 5 = 0
$$

and sketch its graph.

## Hint

Complete the square in $x$ and in $y$. Pay attention to the minus sign in front of the $y$ group.

## Solution

Group the terms:

$$
4(x^{2} - 2x) - (y^{2} + 6y) = 5.
$$

Complete both squares, adding $4 \cdot 1$ and subtracting $9$ on the left:

$$
4(x^{2} - 2x + 1) - (y^{2} + 6y + 9) = 5 + 4 - 9,
$$

$$
4(x - 1)^{2} - (y + 3)^{2} = 0.
$$

With $u = x - 1$ and $v = y + 3$ this is

$$
4u^{2} - v^{2} = 0,
$$

or

$$
(2u - v)(2u + v) = 0.
$$

This is the equation of two intersecting lines, $v = 2u$ and $v = -2u$, crossing at the new origin $(u, v) = (0, 0)$, that is at $(x, y) = (1, -3)$. In the original coordinates the lines are

$$
y + 3 = 2(x - 1) \Rightarrow y = 2x - 5,
$$

$$
y + 3 = -2(x - 1) \Rightarrow y = -2x - 1.
$$

To sketch, draw the two lines through $(1, -3)$ with slopes $2$ and $-2$.
