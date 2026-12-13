---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q175"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 49
question_label: "49"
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

49. Show that $\lceil x - \frac{1}{2} \rceil$ is the closest integer to the number $x$, except when $x$ is midway between two integers, when it is the smaller of these two integers.

## Hint

Use $m - 1 < x - 1/2 \le m$ where $m = \lceil x - 1/2 \rceil$, and derive $|x - m| \le 1/2$. Then analyze the midway case.

## Solution

Let $m = \lceil x - \frac{1}{2} \rceil$. By definition $m - 1 < x - \frac{1}{2} \le m$, i.e.
$m - \frac{1}{2} \le x < m + \frac{1}{2}$.
So $|x - m| \le \frac{1}{2}$ and $m$ is a closest integer to $x$.

If $x$ is not midway, $|x - m| < 1/2$ and $m$ is the unique closest integer. If $x = k + \frac{1}{2}$ is midway between $k$ and $k+1$, then $m = \lceil k \rceil = k$, the smaller of the two.
