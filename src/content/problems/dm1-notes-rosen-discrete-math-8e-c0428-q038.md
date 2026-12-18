---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q038"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 38
question_label: "6.1 Exercise 38"
points: null
language: "en"
topics:
  - "counting-rules"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q038.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
references:
  - kind: section
    label: Section 2.3
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 170
    excerpt: 2.3 Functions 2.3.1 Introduction In many instances we assign to each element of a set a particular element of a second set (which may be the same as the ﬁrst). For example, suppose that each student in a discrete mathematics class is assigned a letter grade from the set {A, B, C, D, F}. And suppose that the grades are A for Adams, C for Chou, B for Goodfriend, A for Rodriguez, and F for Stevens. This assignment of grades is illustrated in Figure 1. This assignment is an example of a function. The concept of a function is extremely important in mathematics and computer science.

---

## Problem

How many partial functions (see Section 2.3) are there from a set with five elements to sets with each of these number of elements?

a) 1

b) 2

c) 5

d) 9

## Hint

A partial function assigns each domain element either one of $n$ values or "undefined", giving $n+1$ options per element.

## Solution

Each of the 5 domain elements is either undefined or mapped to one of $n$ values, so there are $(n+1)^5$ partial functions.

a) $2^5 = \boxed{32}$

b) $3^5 = \boxed{243}$

c) $6^5 = \boxed{7776}$

d) $10^5 = \boxed{100{,}000}$
