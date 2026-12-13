---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q030"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 30
question_label: "30"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

30. What is the Cartesian product $A \times B$, where $A$ is the set of courses offered by the mathematics department at a university and $B$ is the set of mathematics professors at this university? Give an example of how this Cartesian product can be used.

## Hint

The product pairs each course with each professor: $A \times B = \{(a, b) \mid a \in A, b \in B\}$. Think of what one such pair could represent administratively.

## Solution

$A \times B$ is the set of all ordered pairs $(a, b)$ where $a$ is a mathematics course and $b$ is a mathematics professor, that is, all possible course-professor combinations.

Example of use: the pair $(a, b)$ can record that professor $b$ is qualified to teach (or has been assigned to) course $a$. A relation "teaches" between courses and professors can then be defined as a subset of $A \times B$, and a scheduling office can use it to match every course to one of the professors who can teach it.
