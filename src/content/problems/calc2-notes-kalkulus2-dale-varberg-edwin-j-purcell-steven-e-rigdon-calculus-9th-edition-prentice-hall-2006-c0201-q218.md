---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q218"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 41
question_label: "Sample Test 41"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q218.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 220)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A fence, 8 feet high, is parallel to the wall of a building and 1 foot from the building. What is the shortest plank that can go over the fence, from the level ground, to prop the wall?

## Hint

For a plank at angle $\theta$ with the ground, its length is $8\csc\theta + \sec\theta$; minimize.

## Solution

Let $\theta$ be the angle the plank makes with the ground. The part from the ground to the top of the fence has length $8\csc\theta$, and the part from the fence top to the wall (horizontal run 1 ft) has length $\sec\theta$. So
$$L(\theta) = 8\csc\theta + \sec\theta, \quad 0 < \theta < \frac\pi2.$$
Minimizing (set $L' = -8\csc\theta\cot\theta + \sec\theta\tan\theta = 0$ and solve numerically) gives the standard result
$$L_{\min} = \left(8^{2/3} + 1^{2/3}\right)^{3/2} = 5^{3/2} = 5\sqrt5 \approx \boxed{11.18 \text{ ft}}.$$
