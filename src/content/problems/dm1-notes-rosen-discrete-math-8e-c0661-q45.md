---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q45"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 45
question_label: "Exercise 45"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
proposed_topics:
  - "partitions"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 671 / book p. 648)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Which of these are partitions of the set $\mathbb{Z} \times \mathbb{Z}$ of ordered pairs of integers?

a)
- the set of pairs $(x, y)$, where $x$ or $y$ is odd
- the set of pairs $(x, y)$, where $x$ is even
- the set of pairs $(x, y)$, where $y$ is even

b)
- the set of pairs $(x, y)$, where both $x$ and $y$ are odd
- the set of pairs $(x, y)$, where exactly one of $x$ and $y$ is odd
- the set of pairs $(x, y)$, where both $x$ and $y$ are even

c)
- the set of pairs $(x, y)$, where $x$ is positive
- the set of pairs $(x, y)$, where $y$ is positive
- the set of pairs $(x, y)$, where both $x$ and $y$ are negative

d)
- the set of pairs $(x, y)$, where $3 \mid x$ and $3 \mid y$
- the set of pairs $(x, y)$, where $3 \mid x$ and $3 \nmid y$
- the set of pairs $(x, y)$, where $3 \nmid x$ and $3 \mid y$
- the set of pairs $(x, y)$, where $3 \nmid x$ and $3 \nmid y$

e)
- the set of pairs $(x, y)$, where $x > 0$ and $y > 0$
- the set of pairs $(x, y)$, where $x > 0$ and $y \le 0$
- the set of pairs $(x, y)$, where $x \le 0$ and $y > 0$
- the set of pairs $(x, y)$, where $x \le 0$ and $y \le 0$

f)
- the set of pairs $(x, y)$, where $x \ne 0$ and $y \ne 0$
- the set of pairs $(x, y)$, where $x = 0$ and $y \ne 0$
- the set of pairs $(x, y)$, where $x \ne 0$ and $y = 0$

## Hint

Each family is described by cases on $x$ and $y$. It is a partition when the cases are mutually exclusive and cover every ordered pair. Test the pairs $(0, 0)$, $(1, 1)$, and $(0, 1)$ against each family.

## Solution

a) No. The pair $(0, 1)$ lies in the first set (since $y$ is odd) and in the third set (since $x$ is even), so the sets overlap.

b) Yes. Each pair falls into exactly one of the three parity combinations of $(x, y)$.

c) No. The pair $(1, 1)$ lies in the first and in the second set, and $(0, 0)$ lies in none of the three.

d) Yes. Divisibility of $x$ by 3 and divisibility of $y$ by 3 give four mutually exclusive and exhaustive cases.

e) Yes. The signs of $x$ and $y$ give the four cases, using $x > 0$ or $x \le 0$ and $y > 0$ or $y \le 0$.

f) No. The pair $(0, 0)$ lies in none of the three sets.
