---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q63"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 63
question_label: "5.4 #45"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q63.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

45. Use a merge sort to sort b, d, a, f, g, h, z, p, o, k into alphabetic order. Show all the steps used by the algorithm.

## Hint

The algorithm is the same as in Exercise 44, applied to ten items with alphabetical order in place of numerical order.

## Solution

Splitting (top-down):

- $[b,d,a,f,g,h,z,p,o,k]$
  - $[b,d,a,f,g]$
    - $[b,d]$
      - $[b]$, $[d]$
    - $[a,f,g]$
      - $[a]$, $[f,g]$
        - $[f]$, $[g]$
  - $[h,z,p,o,k]$
    - $[h,z]$
      - $[h]$, $[z]$
    - $[p,o,k]$
      - $[p]$, $[o,k]$
        - $[o]$, $[k]$

Merging (bottom-up):

- $[b]$ and $[d]$ merge to $[b,d]$
- $[f]$ and $[g]$ merge to $[f,g]$
- $[a]$ and $[f,g]$ merge to $[a,f,g]$
- $[b,d]$ and $[a,f,g]$ merge to $[a,b,d,f,g]$
- $[h]$ and $[z]$ merge to $[h,z]$
- $[o]$ and $[k]$ merge to $[k,o]$
- $[p]$ and $[k,o]$ merge to $[k,o,p]$
- $[h,z]$ and $[k,o,p]$ merge to $[h,k,o,p,z]$
- $[a,b,d,f,g]$ and $[h,k,o,p,z]$ merge to $\boxed{[a,b,d,f,g,h,k,o,p,z]}$
