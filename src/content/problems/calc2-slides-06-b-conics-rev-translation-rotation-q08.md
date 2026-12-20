---
id: "calc2-slides-06-b-conics-rev-translation-rotation-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-b Conics - Rev Translation Rotation"
paper_slug: "calc2-slides-06-b-conics-rev-translation-rotation"
question_number: 8
question_label: "Example 2"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-b-conics-rev-translation-rotation-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/4. Irisan Kerucut/06-b-Conics - Rev Translation Rotation.pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, leaving academic_year and term Unknown."
  - "The source slide is an image-only page, so the statement was read from a rendered page."
---

## Problem

Given the equation $4x^{2} + y^{2} + 40x - 2y + 97 = 0$, find the equation of its graph after a translation with new origin $(-5, 1)$.

## Hint

With new origin $(h, k)$, substitute $x = u + h$ and $y = v + k$. Here $x = u - 5$ and $y = v + 1$.

## Solution

Replace $x$ by $u - 5$ and $y$ by $v + 1$:

$$
4(u - 5)^{2} + (v + 1)^{2} + 40(u - 5) - 2(v + 1) + 97 = 0.
$$

Expand:

$$
4u^{2} - 40u + 100 + v^{2} + 2v + 1 + 40u - 200 - 2v - 2 + 97 = 0.
$$

The linear terms cancel and the constants combine to $-4$, so

$$
4u^{2} + v^{2} - 4 = 0,
$$

that is

$$
4u^{2} + v^{2} = 4,
$$

or

$$
u^{2} + \frac{v^{2}}{4} = 1.
$$

This is the equation of an ellipse centered at the new origin.
