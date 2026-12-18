---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q103"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 25
question_label: "6.2 Exercise 25"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

Show that whenever 25 girls and 25 boys are seated around a circular table there is always a person both of whose neighbors are boys.

## Hint

Assume nobody has two boy neighbors and compare the number of maximal blocks of girls with the number of maximal blocks of boys.

## Solution

Suppose, for contradiction, that no person has two boy neighbors. A maximal block of consecutive girls cannot have length 1, because a lone girl would have boys on both sides. Hence there are at most $\lceil 25/2 \rceil = 12$ girl blocks. A maximal block of boys cannot have length 3 or more, because an interior boy of such a block would have two boy neighbors. Hence 25 boys form at least $\lceil 25/2 \rceil = 13$ boy blocks. But around a circle the number of girl blocks equals the number of boy blocks, a contradiction.
