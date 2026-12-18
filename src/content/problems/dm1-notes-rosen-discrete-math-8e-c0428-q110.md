---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q110"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 32
question_label: "6.2 Exercise 32"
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
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
references:
  - kind: example
    label: Example 13
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 448
    excerpt: 'EXAMPLE 13 The ﬁnal example shows how the generalized pigeonhole principle can be applied to an important part of combinatorics called Ramsey theory, after the English mathematician F. P. Ramsey. In general, Ramsey theory deals with the distribution of subsets of elements of sets. Assume that in a group of six people, each pair of individuals consists of two friends or two enemies. Show that there are either three mutual friends or three mutual enemies in the group. Solution: Let A be one of the six people. Of the ﬁve other people in the group, there are either three or more who are friends of A, or three or more who are enemies of A. This follows from'

---

## Problem

Show that if $m$ and $n$ are integers with $m \ge 2$ and $n \ge 2$, then the Ramsey numbers $R(m, n)$ and $R(n, m)$ are equal. (Recall that Ramsey numbers were discussed after Example 13 in Section 6.2.)

## Hint

Interchange the roles of friends and enemies.

## Solution

A group with $R(m,n)$ people contains $m$ mutual friends or $n$ mutual enemies under any friendship relation. Interchanging the roles of friends and enemies, the same group contains $n$ mutual friends or $m$ mutual enemies, so $R(n,m) \le R(m,n)$. Applying the argument again gives $R(m,n) \le R(n,m)$, hence equality.
