---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q197"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 22
question_label: "6.4 Exercise 22"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q197.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $b$ is an integer with $b \ge 7$. Use the binomial theorem and the appropriate row of Pascal's triangle to find the base-$b$ expansion of $(11)_b^4$ [that is, the fourth power of the number $(11)_b$ in base-$b$ notation].

## Hint

$(11)_b = b + 1$, so expand $(b+1)^4$ and note that every coefficient is less than $b$ when $b \ge 7$.

## Solution

$(11)_b = b + 1$, so
$$(11)_b^4 = (b+1)^4 = b^4 + 4b^3 + 6b^2 + 4b + 1.$$
For $b \ge 7$ all digits $1, 4, 6$ are less than $b$, so the base-$b$ expansion is $\boxed{(14641)_b}$.
