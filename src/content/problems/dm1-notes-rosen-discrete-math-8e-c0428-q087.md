---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q087"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 9
question_label: "6.2 Exercise 9"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 449)"
rubric_files: []
has_diagram: false
---

## Problem

Let $n$ be a positive integer. Show that in any set of $n$ consecutive integers there is exactly one divisible by $n$.

## Hint

Look at the remainders of the $n$ consecutive integers modulo $n$.

## Solution

Let the integers be $a, a+1, \ldots, a+n-1$. Their remainders modulo $n$ are $n$ consecutive residues, hence all distinct, so they are exactly $0, 1, \ldots, n-1$ in some order. Exactly one of them is $0$, which means exactly one of the integers is divisible by $n$.
