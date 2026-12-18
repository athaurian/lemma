---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q113"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 35
question_label: "6.2 Exercise 35"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q113.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

In the 17th century, there were more than 800,000 inhabitants of Paris. At the time, it was believed that no one had more than 200,000 hairs on their head. Assuming these numbers are correct and that everyone has at least one hair on their head (that is, no one is completely bald), use the pigeonhole principle to show, as the French writer Pierre Nicole did, that there had to be two Parisians with the same number of hairs on their heads. Then use the generalized pigeonhole principle to show that there had to be at least five Parisians at that time with the same number of hairs on their heads.

## Hint

The possible hair counts are $1, 2, \ldots, 200{,}000$, giving 200,000 boxes. For five, use more than 800,000 inhabitants.

## Solution

There are $200{,}000$ possible positive hair counts, fewer than the $800{,}000+$ inhabitants, so two Parisians had the same number of hairs. For five: since there were more than $800{,}000$ inhabitants, the generalized pigeonhole principle gives a hair count shared by at least
$$\left\lceil \frac{800{,}001}{200{,}000} \right\rceil = \boxed{5}$$
Parisians.
