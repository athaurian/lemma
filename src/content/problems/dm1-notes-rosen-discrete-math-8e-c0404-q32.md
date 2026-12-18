---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q32"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 32
question_label: "5.4 #14"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)"
rubric_files: []
has_diagram: false
---

## Problem

14. Give a recursive algorithm for finding a mode of a list of integers. (A mode is an element in the list that occurs at least as often as every other element.)

## Hint

Find a mode $b$ of the first $n-1$ elements, then compare its number of occurrences with the occurrences of the last element $a_n$.

## Solution

```
procedure mode(a1, ..., an: integers, n >= 1)
    if n = 1 then return a1
    else
        b := mode(a1, ..., a_{n-1})
        c := count(b, a1, ..., a_{n-1})
        d := count(an, a1, ..., a_{n-1})
        if d + 1 > c then return an
        else return b

procedure count(t: integer, a1, ..., ak: integers)
    c := 0
    for j := 1 to k
        if aj = t then c := c + 1
    return c
```

Correctness: by induction $b$ is a mode of $a_1, \dots, a_{n-1}$, so it occurs $c$ times there and no element of the first $n-1$ terms occurs more than $c$ times. In the full list, $a_n$ occurs $d + 1$ times and every other element at most $c$ times. So the mode is $a_n$ exactly when $d + 1 > c$, and $b$ otherwise.
