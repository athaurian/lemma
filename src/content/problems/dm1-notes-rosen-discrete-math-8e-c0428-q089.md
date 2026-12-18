---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q089"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 11
question_label: "6.2 Exercise 11"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q089.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 449)"
rubric_files: []
has_diagram: false
---

## Problem

What is the minimum number of students, each of whom comes from one of the 50 states, who must be enrolled in a university to guarantee that there are at least 100 who come from the same state?

## Hint

Use the generalized pigeonhole principle: $\lceil N/50 \rceil \ge 100$.

## Solution

With $N$ students and $50$ states, the generalized pigeonhole principle gives a state with at least $\lceil N/50 \rceil$ students. The smallest $N$ with $\lceil N/50 \rceil \ge 100$ is $N = 50 \cdot 99 + 1 = \boxed{4951}$.
