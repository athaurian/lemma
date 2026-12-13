---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q004"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 4
question_label: "4"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q004.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 154)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

4. For each of these intervals, list all its elements or explain why it is empty.

a) $[a, a] \quad$ b) $[a, a) \quad$ c) $(a, a] \quad$ d) $(a, a) \quad$ e) $(a, b)$, where $a > b \quad$ f) $[a, b]$, where $a > b$

## Hint

An interval is a set of real numbers, so $[a, a]$ is not the pair of endpoints: it is every real number $x$ with $a \le x \le a$.

## Solution

a) $[a, a] = \{x \in \mathbb{R} \mid a \le x \le a\} = \boxed{\{a\}}$: the only element is $a$.

b) $[a, a)$ requires $a \le x < a$, which is impossible, so it is $\boxed{\emptyset}$.

c) $(a, a]$ requires $a < x \le a$, impossible, so $\boxed{\emptyset}$.

d) $(a, a)$ requires $a < x < a$, impossible, so $\boxed{\emptyset}$.

e) If $a > b$, no real number satisfies both $a < x$ and $x < b$ (since that would force $a < b$), so $\boxed{\emptyset}$.

f) If $a > b$, no real number satisfies $a \le x \le b$, so $\boxed{\emptyset}$.
