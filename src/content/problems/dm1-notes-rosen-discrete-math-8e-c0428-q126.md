---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q126"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 48
question_label: "6.2 Exercise 48"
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
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 451)"
rubric_files: []
has_diagram: false
---

## Problem

Let $n_1, n_2, \ldots, n_t$ be positive integers. Show that if $n_1 + n_2 + \cdots + n_t - t + 1$ objects are placed into $t$ boxes, then for some $i$, $i = 1, 2, \ldots, t$, the $i$th box contains at least $n_i$ objects.

## Hint

Argue by contradiction: if box $i$ had at most $n_i - 1$ objects, the total would be at most $n_1 + \cdots + n_t - t$.

## Solution

Suppose box $i$ contains at most $n_i - 1$ objects for every $i$. Then the total number of objects is at most
$$\sum_{i=1}^{t} (n_i - 1) = n_1 + \cdots + n_t - t,$$
which is one less than the number $n_1 + \cdots + n_t - t + 1$ of objects. This contradiction shows some box $i$ contains at least $n_i$ objects.
