---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q174"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 48
question_label: "48"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

48. Show that $\lfloor x + \frac{1}{2} \rfloor$ is the closest integer to the number $x$, except when $x$ is midway between two integers, when it is the larger of these two integers.

## Hint

Use the defining inequalities of the floor: $n \le x + 1/2 < n + 1$ where $n = \lfloor x + 1/2 \rfloor$. Derive $|x - n| \le 1/2$ and analyze equality.

## Solution

Let $n = \lfloor x + \frac{1}{2} \rfloor$. By definition $n \le x + \frac{1}{2} < n + 1$, i.e.
$n - \frac{1}{2} \le x < n + \frac{1}{2}$.
So $|x - n| \le \frac{1}{2}$: the distance from $x$ to $n$ is at most $1/2$, hence $n$ is a closest integer to $x$ (any other integer is at distance $> 1/2$).

If $x$ is not midway between two integers, $|x - n| < 1/2$ and $n$ is the unique closest integer. If $x$ is midway, $x = k + \frac{1}{2}$ for some integer $k$, and $n = \lfloor k + 1 \rfloor = k + 1$, the larger of $k$ and $k + 1$.
