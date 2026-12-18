---
id: "calc1-notes-varberg-calculus-c0366-q112"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 10
question_label: "6.8 Sample Test 10"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q112.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

An object weighing 200 pounds is suspended from the top of a building by a uniform cable. If the cable is 100 feet long and weighs 120 pounds, how much work is done in pulling the object and the cable to the top?

## Hint

The object is lifted 100 ft; a cable segment at depth $y$ (weight $1.2\,y$ ... careful) is lifted $y$ ft.

## Solution

The cable weighs $120/100 = 1.2$ lb/ft. Lifting the object 100 ft takes $200\cdot 100 = 20{,}000$ ft-lb. A cable element of length $dy$ at depth $y$ below the top weighs $1.2\,dy$ and is lifted $y$ ft, so the cable work is
$$\int_0^{100} 1.2\,y\,dy = 1.2\cdot\frac{100^2}{2} = 6000 \text{ ft-lb}.$$
Total work $= 20{,}000 + 6{,}000 = \boxed{26{,}000}$ ft-lb.
