---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q21"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 21
question_label: "2.4 #21"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q21.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)"
has_diagram: false
---

## Problem

A factory makes custom sports cars at an increasing rate. In the first month only one car is made, in the second month two cars are made, and so on, with $n$ cars made in the $n$th month.

a) Set up a recurrence relation for the number of cars produced in the first $n$ months by this factory.

b) How many cars are produced in the first year?

c) Find an explicit formula for the number of cars produced in the first $n$ months by this factory.

## Hint

Let $S_n$ be the total after $n$ months. Month $n$ adds exactly $n$ cars to the previous total, and the sum $1 + 2 + \cdots + n$ has a closed form.

## Solution

a) $\boxed{S_n = S_{n-1} + n}$ for $n \ge 1$, with $S_0 = 0$.

b) $S_{12} = 1 + 2 + \cdots + 12 = \boxed{78}$ cars.

c) $S_n = \boxed{\dfrac{n(n+1)}{2}}$.
