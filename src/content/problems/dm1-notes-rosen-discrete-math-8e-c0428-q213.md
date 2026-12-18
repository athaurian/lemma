---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q213"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 38
question_label: "6.4 Exercise 38"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q213.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 468)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 37
    id: dm1-notes-rosen-discrete-math-8e-c0428-q212
  - kind: corollary
    label: Corollary 2
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 468
  - kind: section
    label: Section 6.3
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 452
    excerpt: 6.3 Permutations and Combinations 429 Extra Examples

---

## Problem

Use Exercise 37 to give an alternative proof of Corollary 2 in Section 6.3, which states that $\binom{n}{k} = \binom{n}{n-k}$ whenever $k$ is an integer with $0 \le k \le n$. [Hint: Consider the number of paths of the type described in Exercise 37 from $(0,0)$ to $(n-k,k)$ and from $(0,0)$ to $(k,n-k)$.]

## Hint

Reflecting a path across the line $y = x$ swaps right and upward steps and gives a bijection between the two path families.

## Solution

By Exercise 37, paths from $(0,0)$ to $(n-k,k)$ number $\binom{n}{k}$ and paths from $(0,0)$ to $(k,n-k)$ number $\binom{n}{n-k}$. Swapping the two coordinates (reflection in the line $y = x$) maps each path of the first family bijectively onto a path of the second, so the counts are equal: $\binom{n}{k} = \binom{n}{n-k}$.
