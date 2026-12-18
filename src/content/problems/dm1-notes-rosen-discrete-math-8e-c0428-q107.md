---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q107"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 29
question_label: "6.2 Exercise 29"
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
---

## Problem

Show that in a group of 10 people (where any two people are either friends or enemies), there are either three mutual friends or four mutual enemies, and there are either three mutual enemies or four mutual friends.

## Hint

First prove $R(3,4) \le 9$: pick a person and bound the number of friends and enemies using $R(3,3) = 6$.

## Solution

We prove that among 9 people there are either three mutual friends or four mutual enemies (so certainly among 10).

Assume there are no three mutual friends and no four mutual enemies. For any person $v$:

- $v$ has at most 3 friends. If $v$ had 4 friends, among those 4 either two are friends (giving three mutual friends with $v$) or all pairs are enemies (giving four mutual enemies).
- $v$ has at most 5 enemies. If $v$ had 6 enemies, among those 6 there would be three mutual friends or three mutual enemies (since $R(3,3) = 6$); three mutual enemies together with $v$ would give four mutual enemies, and three mutual friends are forbidden by assumption.

Hence $v$ has at most $3 + 5 = 8$ acquaintances, but there are 9 other people, a contradiction. Therefore the claim holds.

Applying the same argument with friends and enemies interchanged gives either three mutual enemies or four mutual friends.
