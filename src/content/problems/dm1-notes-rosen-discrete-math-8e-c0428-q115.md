---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q115"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 37
question_label: "6.2 Exercise 37"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q115.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

There are 38 different time periods during which classes at a university can be scheduled. If there are 677 different classes, how many different rooms will be needed?

## Hint

In the worst case every time period is used, so the rooms needed is the ceiling of $677/38$.

## Solution

Each class needs a room in one of 38 time periods, so at least
$$\left\lceil \frac{677}{38} \right\rceil = \boxed{18}$$
rooms are needed ($38 \cdot 17 = 646 < 677 \le 684 = 38 \cdot 18$), and 18 rooms suffice by scheduling at most 18 classes per time period.
