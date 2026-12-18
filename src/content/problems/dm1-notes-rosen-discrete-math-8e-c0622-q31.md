---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q31"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 31
question_label: "31"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)"
has_diagram: false
has_illegible: false
---

## Problem

31. Let $A$ be the set of students at your school and $B$ the set of books in the school library. Let $R_1$ and $R_2$ be the relations consisting of all ordered pairs $(a, b)$, where student $a$ is required to read book $b$ in a course, and where student $a$ has read book $b$, respectively. Describe the ordered pairs in each of these relations.

    a) $R_1 \cup R_2$ b) $R_1 \cap R_2$

    c) $R_1 \oplus R_2$ d) $R_1 - R_2$

    e) $R_2 - R_1$

## Hint

Translate each set operation into "or", "and", "exactly one", and the two set differences.

## Solution

a) $R_1 \cup R_2$: $(a, b)$ where student $a$ is required to read book $b$ in a course or has read book $b$.

b) $R_1 \cap R_2$: $(a, b)$ where $a$ is required to read $b$ and has read $b$.

c) $R_1 \oplus R_2$: $(a, b)$ where exactly one holds. This covers $a$ required to read $b$ without having read it, and $a$ having read $b$ without being required to.

d) $R_1 - R_2$: $(a, b)$ where $a$ is required to read $b$ but has not read it.

e) $R_2 - R_1$: $(a, b)$ where $a$ has read $b$ but is not required to.
