---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q215"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 40
question_label: "6.4 Exercise 40"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q215.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 468)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 37
    id: dm1-notes-rosen-discrete-math-8e-c0428-q212

---

## Problem

Use Exercise 37 to prove Pascal's identity. [Hint: Show that a path of the type described in Exercise 37 from $(0,0)$ to $(n+1-k,k)$ passes through either $(n+1-k,k-1)$ or $(n-k,k)$, but not through both.]

## Hint

Look at the last step of the path: it is either right or upward.

## Solution

By Exercise 37, $\binom{n+1}{k}$ counts paths from $(0,0)$ to $(n+1-k,k)$. The last step of such a path is either an upward step from $(n+1-k,k-1)$ or a right step from $(n-k,k)$, and the two cases are disjoint. Paths of the first kind number $\binom{n}{k-1}$ and of the second $\binom{n}{k}$, so
$$\binom{n+1}{k} = \binom{n}{k-1} + \binom{n}{k}.$$
